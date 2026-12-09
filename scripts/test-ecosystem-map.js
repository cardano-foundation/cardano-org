/**
 * Tests for the ecosystem map: grouping and order (src/data/ecosystemMap.js), transaction
 * lookup (src/data/appStatsCore.js), the image layout (scripts/lib/ecosystem-map-layout.js)
 * and the image life cycle (scripts/generate-ecosystem-map.js). Runs without Chrome, except
 * the text width check, which is skipped on CI and when no Chrome is found.
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const { buildEcosystemMap, MapGroups } = require('../src/data/ecosystemMap.js');
const { createTxLookup, normalizeTitle } = require('../src/data/appStatsCore.js');
const L = require('./lib/ecosystem-map-layout.js');
const { ensureEcosystemMap, variantHash, parseCategories, loadMap, fileName } = require('./generate-ecosystem-map.js');
const { parseShowcases } = require('./lib/parse-apps.cjs');
const { findChrome } = require('./lib/app-og-cards.js');
const { fixtureApps } = require('./ecosystem-map/fixture.js');

const siteDir = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(siteDir, 'src/data/apps.js'), 'utf8');
const categories = parseCategories(source);
const realApps = parseShowcases(source).apps;
const { map: realMap } = loadMap();

const allApps = (map) => map.flatMap((group) => group.blocks.flatMap((block) => block.apps.map(({ app }) => app)));

test('1: every app appears exactly once', () => {
  const titles = allApps(realMap).map((app) => app.title);
  assert.strictEqual(titles.length, realApps.length);
  assert.strictEqual(new Set(titles).size, titles.length);
  const total = realMap.reduce((sum, group) => sum + group.count, 0);
  assert.strictEqual(total, realApps.length);
});

test('2: every category belongs to exactly one group', () => {
  for (const id of Object.keys(categories)) {
    const groups = MapGroups.filter((group) => group.categories.includes(id));
    assert.strictEqual(groups.length, 1, `Category "${id}" needs a group in MapGroups (src/data/ecosystemMap.js)`);
  }
});

test('3: order inside a category', () => {
  const cats = {
    dex: { label: 'DEX', color: '#000', trackable: true },
    wallet: { label: 'Wallet', color: '#000', trackable: false },
  };
  const apps = [
    { title: 'Bravo', category: 'dex', maintainerPick: false },
    { title: 'Alpha', category: 'dex', maintainerPick: false },
    { title: 'Charlie', category: 'dex', maintainerPick: true },
    { title: 'Delta', category: 'dex', maintainerPick: false },
    { title: 'Zulu', category: 'wallet', maintainerPick: false },
    { title: 'Yankee', category: 'wallet', maintainerPick: true },
    { title: 'Xray', category: 'wallet', maintainerPick: false },
  ];
  const tx = { Delta: 50, Bravo: 10, Alpha: 10, Charlie: 10, Zulu: 999 };
  const map = buildEcosystemMap(apps, cats, (app) => tx[app.title] || 0);
  const order = (id) =>
    map
      .flatMap((group) => group.blocks)
      .find((block) => block.id === id)
      .apps.map(({ app }) => app.title);
  // Most transactions first, ties by maintainer pick, then title.
  assert.deepStrictEqual(order('dex'), ['Delta', 'Charlie', 'Alpha', 'Bravo']);
  // Not trackable: transactions do not count.
  assert.deepStrictEqual(order('wallet'), ['Yankee', 'Xray', 'Zulu']);
});

test('4 and 4a: transaction lookup', () => {
  const stats = {
    appStats: [
      { label: 'minswap', txCount: 10 },
      { label: 'custom', txCount: 20 },
      { label: 'notary', txCount: 30 },
    ],
    metadataLabelStats: [{ label: 674, txCount: 40 }],
  };
  const lookup = createTxLookup(stats);
  assert.strictEqual(lookup({ title: 'Anything', statsLabel: 'custom' }), stats.appStats[1]);
  assert.strictEqual(lookup({ title: 'Anything', metadataLabel: 674 }), stats.metadataLabelStats[0]);
  assert.strictEqual(lookup({ title: 'Minswap DEX' }), stats.appStats[0]);
  // A metadata label without a row ends the search, even when the title would match.
  assert.strictEqual(lookup({ title: 'Notary', metadataLabel: 999 }), null);
  // A status label without a row falls through to the title.
  assert.strictEqual(lookup({ title: 'Minswap', statsLabel: 'missing' }), stats.appStats[0]);
  assert.strictEqual(normalizeTitle('  Sundae Swap DEX '), 'sundaeswap');
});

test('5: all categories are read from apps.js', () => {
  const start = source.indexOf('export const Categories');
  const end = source.indexOf('\nexport ', start + 1);
  const labels = source.slice(start, end).match(/^\s+label:/gm).length;
  assert.strictEqual(Object.keys(categories).length, labels);
});

test('6: image life cycle', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ecosystem-map-test-'));
  const outDir = path.join(dir, 'img');
  const metaFile = path.join(dir, 'meta.json');
  const quiet = [];
  const warn = (message) => quiet.push(message);
  const stamp = { epoch: 700, date: '2027-01-01' };
  const write = (name) => fs.writeFileSync(path.join(outDir, name), 'jpg');
  const okRender = async (name, file) => fs.writeFileSync(file, 'jpg');
  const jobs = (share, og) => [
    { name: 'share', hash: share },
    { name: 'og', hash: og },
  ];
  try {
    // No images at all, no Chrome: both paths null, metadata still written.
    let meta = await ensureEcosystemMap({ jobs: jobs('aaaaaaaa', 'bbbbbbbb'), outDir, metaFile, render: null, stamp, warn });
    assert.deepStrictEqual(meta.share, { path: null, epoch: null, date: null, stale: false });
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(metaFile, 'utf8')), meta);

    // Rendering writes both images and the register.
    meta = await ensureEcosystemMap({ jobs: jobs('aaaaaaaa', 'bbbbbbbb'), outDir, metaFile, render: okRender, stamp, warn });
    assert.strictEqual(meta.share.path, `/img/ecosystem-map/${fileName('share', 'aaaaaaaa')}`);
    assert.strictEqual(meta.share.epoch, 700);
    assert.strictEqual(meta.og.stale, false);

    // Current hash present: no warning, not stale.
    quiet.length = 0;
    meta = await ensureEcosystemMap({ jobs: jobs('aaaaaaaa', 'bbbbbbbb'), outDir, metaFile, render: null, stamp, warn });
    assert.strictEqual(meta.share.stale, false);
    assert.strictEqual(quiet.length, 0);

    // New hash, no Chrome: the older image stays, marked stale, with its epoch.
    meta = await ensureEcosystemMap({ jobs: jobs('cccccccc', 'bbbbbbbb'), outDir, metaFile, render: null, stamp: { epoch: 701, date: 'x' }, warn });
    assert.strictEqual(meta.share.path, `/img/ecosystem-map/${fileName('share', 'aaaaaaaa')}`);
    assert.strictEqual(meta.share.stale, true);
    assert.strictEqual(meta.share.epoch, 700);
    assert.ok(quiet.some((m) => m.includes('aaaaaaaa') && m.includes('cccccccc')));
    assert.strictEqual(meta.og.stale, false);

    // Mixed: share renders, og fails. Share is replaced, og and its register entry stay.
    const register = () => JSON.parse(fs.readFileSync(path.join(outDir, 'meta.json'), 'utf8'));
    const ogBefore = register().og;
    const mixed = async (name, file) => {
      if (name === 'og') throw new Error('Chrome crashed');
      fs.writeFileSync(file, 'jpg');
    };
    meta = await ensureEcosystemMap({ jobs: jobs('dddddddd', 'eeeeeeee'), outDir, metaFile, render: mixed, stamp: { epoch: 702, date: 'y' }, warn });
    assert.strictEqual(meta.share.path, `/img/ecosystem-map/${fileName('share', 'dddddddd')}`);
    assert.strictEqual(meta.share.epoch, 702);
    assert.ok(!fs.existsSync(path.join(outDir, fileName('share', 'aaaaaaaa'))), 'older share image deleted');
    assert.strictEqual(meta.og.path, `/img/ecosystem-map/${fileName('og', 'bbbbbbbb')}`);
    assert.strictEqual(meta.og.stale, true);
    assert.deepStrictEqual(register().og, ogBefore);

    // A layout that does not fit is a hard error.
    const unfit = async () => {
      throw new L.FitError('does not fit');
    };
    await assert.rejects(
      ensureEcosystemMap({ jobs: jobs('ffffffff', 'eeeeeeee'), outDir, metaFile, render: unfit, stamp, warn }),
      L.FitError
    );

    // Without a register the newest image wins, and its epoch is unknown.
    fs.rmSync(path.join(outDir, 'meta.json'));
    write(fileName('og', '11111111'));
    const future = Date.now() / 1000 + 60;
    fs.utimesSync(path.join(outDir, fileName('og', '11111111')), future, future);
    meta = await ensureEcosystemMap({ jobs: jobs('dddddddd', '22222222'), outDir, metaFile, render: null, stamp, warn });
    assert.strictEqual(meta.og.path, `/img/ecosystem-map/${fileName('og', '11111111')}`);
    assert.strictEqual(meta.og.epoch, null);
    assert.strictEqual(meta.share.epoch, null);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('7: hash covers what the image shows', async () => {
  const variant = L.VARIANTS.share;
  const iconApps = realApps.filter((app) => app.icon).slice(0, 2);
  const cats = {
    dex: { label: 'DEX', color: '#111', trackable: true },
  };
  const apps = [
    { ...iconApps[0], category: 'dex', maintainerPick: false },
    { ...iconApps[1], category: 'dex', maintainerPick: false },
  ];
  const build = (list, c = cats, tx = {}) => buildEcosystemMap(list, c, (app) => tx[app.title] || 0);
  const base = await variantHash('share', variant, build(apps));

  assert.notStrictEqual(await variantHash('share', variant, build(apps, { dex: { ...cats.dex, label: 'Exchanges' } })), base, 'label');
  // Order: more transactions for the one app, then for the other.
  const first = build(apps, cats, { [apps[0].title]: 5 });
  const second = build(apps, cats, { [apps[1].title]: 5 });
  assert.notStrictEqual(await variantHash('share', variant, first), await variantHash('share', variant, second), 'order');
  const otherIcon = realApps.find((app) => app.icon && app.icon !== apps[0].icon && app.icon !== apps[1].icon).icon;
  assert.notStrictEqual(await variantHash('share', variant, build([{ ...apps[0], icon: otherIcon }, apps[1]])), base, 'icon');
  assert.notStrictEqual(await variantHash('share', variant, build(apps), 999), base, 'layout version');
  // Neither the category color nor new counts of a new epoch that keep the order change it.
  assert.strictEqual(await variantHash('share', variant, build(apps, { dex: { ...cats.dex, color: '#f00' } })), base, 'color');
  assert.strictEqual(await variantHash('share', variant, first), await variantHash('share', variant, build(apps, cats, { [apps[0].title]: 9 })), 'epoch');
});

// Conditions every layout must meet, with or without collisions: one slot per app, one
// label per category in the share image, all icons inside the map, no two icons overlap.
function assertLayoutValid(variant, map, solved) {
  const g = L.geometry(variant);
  const apps = L.appsOf(solved.sectors);
  const labels = L.labelsOf(solved.sectors);
  assert.strictEqual(apps.length, allApps(map).length);
  const blocks = map.reduce((sum, group) => sum + group.blocks.length, 0);
  assert.strictEqual(labels.length, variant.names ? blocks : 0);
  const r = solved.icon / 2;
  for (const { app, slot } of apps) {
    assert.ok(slot.x - r >= 0 && slot.x + r <= g.width && slot.y - r >= 0 && slot.y + r <= g.mapHeight, `${app.title} outside`);
  }
  for (let i = 0; i < apps.length; i++) {
    for (let j = i + 1; j < apps.length; j++) {
      const d = Math.hypot(apps[i].slot.x - apps[j].slot.x, apps[i].slot.y - apps[j].slot.y);
      assert.ok(d >= solved.icon, `${apps[i].app.title} overlaps ${apps[j].app.title}`);
    }
  }
}

test('8: share layout of the real data', () => {
  const solved = L.solve(L.geometry(L.VARIANTS.share), realMap);
  assertLayoutValid(L.VARIANTS.share, realMap, solved);
  assert.deepStrictEqual(solved.hits, [], 'adjust the spacing in scripts/lib/ecosystem-map-layout.js');
});

test('8a: og layout of the real data', () => {
  const solved = L.solve(L.geometry(L.VARIANTS.og), realMap);
  assertLayoutValid(L.VARIANTS.og, realMap, solved);
  assert.ok(L.appsOf(solved.sectors).every(({ slot }) => !slot.above));
  assert.deepStrictEqual(solved.hits, []);
});

test('9: capacity', () => {
  const ids = Object.keys(categories);
  const g = L.geometry(L.VARIANTS.share);
  for (const count of [40, 140]) {
    const map = buildEcosystemMap(fixtureApps(count, ids), categories, () => 0);
    assertLayoutValid(L.VARIANTS.share, map, L.solve(g, map));
  }
  const tooMany = buildEcosystemMap(fixtureApps(400, ids), categories, () => 0);
  assert.throws(() => L.solve(g, tooMany), L.FitError);
});

test('10: name wrapping', () => {
  assert.deepStrictEqual(L.wrapName('cardano-tools.io'), ['cardano-tools.io']);
  assert.deepStrictEqual(L.wrapName('Governance Voting Tool'), ['Governance', 'Voting Tool']);
  assert.deepStrictEqual(L.wrapName('Sundae Treasury Dashboard'), ['Sundae', 'Treasury', 'Dashboard']);
});

test('11: collision check catches edge cases', () => {
  const g = L.geometry(L.VARIANTS.share);
  const icon = 40;
  const block = { label: 'Notary', apps: [{}, {}] };
  const sector = (items) => [{ group: { id: 'wallets', label: 'Wallets' }, from: 0, to: Math.PI * 2, items }];
  const app = (title, x, y) => ({ type: 'app', app: { title }, block, slot: { x, y } });
  const hitsOf = (items) => L.collisions(g, sector(items), icon);

  assert.ok(hitsOf([app('A very long name at the left', 30, 300)]).some((h) => h.endsWith('/ edge')), 'left');
  assert.ok(hitsOf([app('A very long name at the right', g.width - 30, 300)]).some((h) => h.endsWith('/ edge')), 'right');
  assert.ok(hitsOf([app('Bottom', 300, g.mapHeight - 25)]).some((h) => h.endsWith('/ edge')), 'bottom');

  // A label turned along its ring, lying on an icon.
  const angle = Math.PI / 3;
  const radius = 300;
  const at = L.pointAt(g, angle, radius);
  const pill = { type: 'label', block, angle, radius };
  assert.ok(hitsOf([pill, app('X', at.x, at.y)]).some((h) => h.startsWith('label Notary / icon')), 'label on icon');

  // A label reaching over the top edge.
  const top = { type: 'label', block, angle: 0, radius: g.center.y - 2 };
  assert.ok(hitsOf([top]).some((h) => h === 'label Notary / edge'), 'label at edge');
});

test('12: estimated text widths are not smaller than in Chrome', { skip: process.env.CI || !findChrome() }, () => {
  const chrome = findChrome();
  const titles = [...new Set(allApps(realMap).flatMap((app) => L.wrapName(app.title)))]
    .sort((a, b) => b.length - a.length)
    .slice(0, 15);
  const labels = realMap.flatMap((group) => group.blocks.map((block) => L.labelText(block)));
  const groups = Object.values(L.GROUP_NAMES);
  const font = path.join(siteDir, 'static/fonts/Chivo-VariableFont_wght.ttf');
  const spans = [
    ...titles.map((t) => ['name', t, 'font-size:10px;font-weight:600']),
    ...labels.map((t) => ['label', t, 'font-size:10.5px;font-weight:800;letter-spacing:0.06em']),
    ...groups.map((t) => ['group', t, 'font-size:11px;font-weight:800;letter-spacing:0.14em']),
  ];
  const html = `<html><head><style>@font-face{font-family:Chivo;src:url(file://${font});font-weight:100 900}
span{font-family:Chivo;white-space:nowrap}</style></head><body>
${spans.map(([, text, style], i) => `<span id="s${i}" style="${style}">${text.replace(/&/g, '&amp;')}</span><br>`).join('')}
<pre id="out"></pre><script>document.fonts.ready.then(() => {
  out.textContent = JSON.stringify([...document.querySelectorAll('span')].map((s) => s.getBoundingClientRect().width));
});</script></body></html>`;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ecosystem-map-widths-'));
  try {
    fs.writeFileSync(path.join(dir, 'w.html'), html);
    const result = spawnSync(
      chrome,
      ['--headless', '--disable-gpu', '--virtual-time-budget=3000', `--user-data-dir=${path.join(dir, 'profile')}`, '--dump-dom', `file://${dir}/w.html`],
      { encoding: 'utf8' }
    );
    const widths = JSON.parse(result.stdout.match(/<pre id="out">([^<]*)<\/pre>/)[1]);
    spans.forEach(([kind, text], i) => {
      const estimate = L.textWidth(text, L.TEXT[kind], kind === 'group' ? 11 : undefined);
      assert.ok(estimate >= widths[i], `${kind} "${text}": estimated ${estimate.toFixed(1)}, Chrome ${widths[i].toFixed(1)}`);
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
