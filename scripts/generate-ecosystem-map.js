//
// Images of the ecosystem map (/apps/map): the share image and the link preview.
//
// Each image is static/img/ecosystem-map/cardano-ecosystem-map-<variant>-<hash>.jpg, where
// the hash covers everything the image shows (layout version, groups, labels, order,
// titles, icons). Images are committed. An image is only rendered when no file with the
// current hash exists. Rendering needs a local Chrome. On CI and Netlify, or when no Chrome
// is found, the newest older image stays in use and is marked stale.
//
// static/img/ecosystem-map/meta.json (committed) records per variant which file was
// rendered from which epoch. src/data/ecosystem-map-meta.json (generated, gitignored) tells
// the page which file to show.
//
// Commands:
//   node scripts/generate-ecosystem-map.js                 render missing images
//   node scripts/generate-ecosystem-map.js --check         icon sizes and collisions, no rendering
//   node scripts/generate-ecosystem-map.js --print-order   the order of the map
//

const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const sharp = require('sharp');
const { parseShowcases, assertEntryCountMatches } = require('./lib/parse-apps.cjs');
const { findChrome, escapeHtml, iconStyle } = require('./lib/app-og-cards.js');
const L = require('./lib/ecosystem-map-layout.js');
const { buildEcosystemMap } = require('../src/data/ecosystemMap.js');
const { createTxLookup } = require('../src/data/appStatsCore.js');

// Bump after every change to the look or the spacing, so every image is rendered again.
const LAYOUT_VERSION = 1;

const siteDir = path.join(__dirname, '..');
const OUT_DIR = path.join(siteDir, 'static/img/ecosystem-map');
const OUT_URL = '/img/ecosystem-map/';
const META_FILE = path.join(siteDir, 'src/data/ecosystem-map-meta.json');
const fontPath = path.join(siteDir, 'static/fonts/Chivo-VariableFont_wght.ttf');
const symbolPath = path.join(siteDir, 'static/img/cardano-white.svg');
const logoPath = path.join(siteDir, 'static/img/cardano-logo-white.svg');

// Brand colors from /brand-assets. The image uses nothing else: blue and its ramp, white,
// and the secondary red and green as accents.
const BRAND = {
  blue: '#0033ad',
  blueDarkest: '#001f68',
  blueLightest: '#0042e1',
  white: '#ffffff',
  red: '#ff5553',
  green: '#3b7982',
};

const fileName = (variant, hash) => `cardano-ecosystem-map-${variant}-${hash}.jpg`;
const filePattern = (variant) => new RegExp(`^cardano-ecosystem-map-${variant}-[0-9a-f]{8}\\.jpg$`);

/** Categories literal from apps.js, which cannot be imported in Node. */
function parseCategories(source) {
  const match = source.match(/export const Categories = (\{[\s\S]*?\n\});/);
  if (!match) throw new Error('Cannot find Categories in apps.js');
  return vm.runInNewContext(`(${match[1]})`);
}

/** The map from the apps directory and the current transaction stats. */
function loadMap() {
  const source = fs.readFileSync(path.join(siteDir, 'src/data/apps.js'), 'utf8');
  const { apps, block } = parseShowcases(source);
  assertEntryCountMatches(apps, block);
  const stats = JSON.parse(fs.readFileSync(path.join(siteDir, 'src/data/tx-stats.json'), 'utf8'));
  const getAppStats = createTxLookup(stats);
  const map = buildEcosystemMap(apps, parseCategories(source), (app) => getAppStats(app)?.txCount ?? 0);
  return { map, stats };
}

// Icon file, content hash and drawing style per app. Apps without an icon file get a letter.
const iconCache = new Map();
async function iconInfo(app) {
  const key = app.icon || `letter:${app.title}`;
  if (iconCache.has(key)) return iconCache.get(key);
  const file = app.icon && path.join(siteDir, 'static', app.icon);
  let info = { file: null, sha: 'letter', style: 'letter' };
  if (file && fs.existsSync(file)) {
    let style = 'tile';
    try {
      style = (await iconStyle(file)).style;
    } catch {
      // Formats sharp cannot read keep the white disc.
    }
    info = { file, sha: crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'), style };
  }
  iconCache.set(key, info);
  return info;
}

/**
 * Hash of everything a variant shows. The epoch is left out: a new epoch that keeps the
 * order keeps the image, and its stamp keeps naming the epoch it was rendered from.
 */
async function variantHash(name, variant, map, version = LAYOUT_VERSION) {
  const hash = crypto.createHash('sha256');
  hash.update(`v${version}\0${name}\0${JSON.stringify(variant)}\0${JSON.stringify(L.GROUP_NAMES)}\0`);
  for (const group of map) {
    hash.update(`group\0${group.id}\0`);
    for (const block of group.blocks) {
      hash.update(`block\0${block.label}\0`);
      for (const { app } of block.apps) {
        const icon = await iconInfo(app);
        hash.update(`app\0${app.title}\0${icon.sha}\0${icon.style}\0`);
      }
    }
  }
  return hash.digest('hex').slice(0, 8);
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * Makes sure every variant has an image and writes the build metadata for the page.
 * Rendering is passed in, so the tests run this without Chrome.
 *
 * Per variant: an image with the current hash is used as it is. Otherwise, when `render`
 * is given, the image is rendered, recorded in the register, and older images of the
 * variant are deleted. When that is not possible, or rendering fails, nothing is deleted
 * and the newest older image stays in use, marked stale.
 *
 * @param {object} options
 * @param {Array<{name: string, hash: string}>} options.jobs
 * @param {string} options.outDir Folder of the images and of meta.json.
 * @param {string} options.metaFile Build metadata the page imports.
 * @param {?(name: string, file: string) => Promise<void>} options.render Null when no Chrome.
 * @param {{epoch: ?number, date: ?string}} options.stamp Epoch and date of the current data.
 * @param {(message: string) => void} [options.warn]
 * @returns {Promise<object>} The build metadata.
 */
async function ensureEcosystemMap({ jobs, outDir, metaFile, render, stamp, warn = console.warn }) {
  fs.mkdirSync(outDir, { recursive: true });
  const registerFile = path.join(outDir, 'meta.json');
  const register = readJson(registerFile) || {};
  const meta = {};

  for (const { name, hash } of jobs) {
    const wanted = fileName(name, hash);
    const pick = (file, stale) => {
      const entry = register[name] && register[name].file === file ? register[name] : null;
      if (!entry) warn(`⚠️  Ecosystem map ${name}: no register entry for ${file}, epoch unknown`);
      meta[name] = { path: OUT_URL + file, epoch: entry ? entry.epoch : null, date: entry ? entry.date : null, stale };
    };

    if (fs.existsSync(path.join(outDir, wanted))) {
      pick(wanted, false);
      continue;
    }

    if (render) {
      try {
        await render(name, path.join(outDir, wanted));
        register[name] = { file: wanted, hash, epoch: stamp.epoch, date: stamp.date };
        fs.writeFileSync(registerFile, JSON.stringify(register, null, 2) + '\n');
        for (const old of fs.readdirSync(outDir)) {
          if (old !== wanted && filePattern(name).test(old)) fs.unlinkSync(path.join(outDir, old));
        }
        console.log(`✅ Rendered ${wanted}`);
        pick(wanted, false);
        continue;
      } catch (err) {
        if (err instanceof L.FitError) throw err;
        warn(`⚠️  Could not render the ecosystem map ${name}: ${err.message.trim()}`);
      }
    }

    // No new image: keep the one from the register, else the newest older one.
    const older = fs.readdirSync(outDir).filter((file) => filePattern(name).test(file));
    let fallback = register[name] && older.includes(register[name].file) ? register[name].file : null;
    if (!fallback && older.length) {
      fallback = older.sort((a, b) => fs.statSync(path.join(outDir, b)).mtimeMs - fs.statSync(path.join(outDir, a)).mtimeMs)[0];
      warn(`⚠️  Ecosystem map ${name}: no register, using the newest image ${fallback}`);
    }
    if (fallback) {
      const current = fallback.match(/-([0-9a-f]{8})\.jpg$/)[1];
      warn(
        `⚠️  Ecosystem map ${name} is stale (has ${current}, expected ${hash}), ` +
          'run yarn build-ecosystem-map locally with Chrome installed and commit the images'
      );
      pick(fallback, true);
    } else {
      warn(`⚠️  Ecosystem map ${name} is missing, run yarn build-ecosystem-map locally with Chrome installed`);
      meta[name] = { path: null, epoch: null, date: null, stale: false };
    }
  }

  fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2) + '\n');
  return meta;
}

function sectorPath(g, from, to, inner, outer) {
  const a = L.pointAt(g, from, inner);
  const b = L.pointAt(g, from, outer);
  const c = L.pointAt(g, to, outer);
  const d = L.pointAt(g, to, inner);
  const large = to - from > Math.PI ? 1 : 0;
  return `M${a.x},${a.y} L${b.x},${b.y} A${outer},${outer} 0 ${large} 1 ${c.x},${c.y} L${d.x},${d.y} A${inner},${inner} 0 ${large} 0 ${a.x},${a.y} Z`;
}

async function iconSvg(g, app, slot, icon, index) {
  const r = icon / 2;
  const info = await iconInfo(app);
  let inner;
  if (info.file) {
    const background = info.style === 'tile-dark' ? BRAND.blueDarkest : BRAND.white;
    inner =
      `<circle cx="${slot.x}" cy="${slot.y}" r="${r}" fill="${background}"/>` +
      `<image href="file://${info.file}" x="${slot.x - r}" y="${slot.y - r}" width="${icon}" height="${icon}" ` +
      `preserveAspectRatio="xMidYMid slice" clip-path="url(#clip${index})"/>`;
  } else {
    inner =
      `<circle cx="${slot.x}" cy="${slot.y}" r="${r}" fill="${BRAND.green}"/>` +
      `<text x="${slot.x}" y="${slot.y + icon * 0.14}" text-anchor="middle" font-size="${icon * 0.42}" font-weight="700" fill="#fff">` +
      `${escapeHtml(app.title.charAt(0).toUpperCase())}</text>`;
  }
  const lines = g.names ? L.wrapName(app.title) : [];
  const name = lines
    .map((line, i) => {
      const y = slot.above ? slot.y - r - 8 - (lines.length - 1 - i) * 11.5 : slot.y + r + 15 + i * 11.5;
      return `<text class="name" x="${slot.x}" y="${y}" text-anchor="middle">${escapeHtml(line)}</text>`;
    })
    .join('');
  return {
    icon:
      `<clipPath id="clip${index}"><circle cx="${slot.x}" cy="${slot.y}" r="${r}"/></clipPath>` +
      `<circle cx="${slot.x}" cy="${slot.y + 2}" r="${r + 3}" fill="${BRAND.blueDarkest}" opacity="0.35"/>` +
      inner +
      `<circle cx="${slot.x}" cy="${slot.y}" r="${r + 1}" fill="none" stroke="${BRAND.white}" stroke-width="2.5"/>`,
    name,
  };
}

async function buildSvg(g, map, { icon, sectors }) {
  const parts = [];
  const far = g.width;

  // Every second group sector is a shade lighter, so the groups read as areas.
  sectors.forEach((sector, i) => {
    if (i % 2 === 0) return;
    parts.push(`<path d="${sectorPath(g, sector.from, sector.to, g.core, far)}" fill="${BRAND.white}" opacity="0.07"/>`);
  });

  // Rings, like ripples around the core.
  const step = icon + g.gap.rings;
  for (let radius = g.core + g.gap.core + icon / 2 - step / 2; radius < far; radius += step) {
    parts.push(`<circle cx="${g.center.x}" cy="${g.center.y}" r="${radius}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>`);
  }

  // Dividers between the groups.
  for (const sector of sectors) {
    const start = L.pointAt(g, sector.from, g.core + 24);
    const end = L.pointAt(g, sector.from, far);
    parts.push(
      `<line x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" stroke="rgba(255,255,255,0.5)" ` +
        `stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>`
    );
  }

  // Category labels and apps. Names are drawn last so nothing covers them.
  const names = [];
  let index = 0;
  for (const sector of sectors) {
    for (const item of sector.items) {
      if (item.type === 'app') {
        const drawn = await iconSvg(g, item.app, item.slot, icon, index++);
        parts.push(drawn.icon);
        names.push(drawn.name);
        continue;
      }
      const at = L.pointAt(g, item.angle, item.radius);
      const width = L.labelWidth(item.block);
      // The label follows the ring and is flipped on the lower half so it never reads upside down.
      let rotation = (item.angle * 180) / Math.PI;
      if (item.angle > Math.PI / 2 && item.angle < (Math.PI * 3) / 2) rotation += 180;
      parts.push(
        `<g transform="translate(${at.x},${at.y}) rotate(${rotation})">` +
          `<rect x="${-width / 2}" y="-11" width="${width}" height="22" rx="11" fill="${BRAND.red}"/>` +
          `<text class="label" x="0" y="4" text-anchor="middle">${escapeHtml(L.labelText(item.block))}</text></g>`
      );
    }
  }
  parts.push(...names);

  // Core with the group names on a ring around it.
  const symbol = g.core * 1.25;
  parts.push(
    `<circle cx="${g.center.x}" cy="${g.center.y}" r="${g.core + 20}" fill="${BRAND.blueDarkest}"/>` +
      `<circle cx="${g.center.x}" cy="${g.center.y}" r="${g.core - 4}" fill="${BRAND.blue}"/>` +
      `<image href="file://${symbolPath}" x="${g.center.x - symbol / 2}" y="${g.center.y - symbol / 2}" width="${symbol}" height="${symbol}"/>`
  );
  const ringRadius = g.core + 3;
  sectors.forEach((sector, i) => {
    const mid = (sector.from + sector.to) / 2;
    // On the lower half the text runs counterclockwise so it stays upright.
    const lower = mid > Math.PI / 2 && mid < (Math.PI * 3) / 2;
    const r = lower ? ringRadius + 11 : ringRadius;
    const a = L.pointAt(g, mid - Math.PI / 2, r);
    const b = L.pointAt(g, mid + Math.PI / 2, r);
    const d = lower ? `M${b.x},${b.y} A${r},${r} 0 0 0 ${a.x},${a.y}` : `M${a.x},${a.y} A${r},${r} 0 0 1 ${b.x},${b.y}`;
    const text = L.GROUP_NAMES[sector.group.id] || sector.group.label.toUpperCase();
    parts.push(
      `<path id="group${i}" d="${d}" fill="none"/>` +
        `<text class="group"><textPath href="#group${i}" startOffset="50%" text-anchor="middle">${escapeHtml(text)}</textPath></text>`
    );
  });

  return parts.join('\n');
}

function stampText(stats) {
  const date = new Date(`${stats.metadata.generated}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return `Epoch ${stats.metadata.chainEpoch}, ${date}`;
}

/** Renders one variant with Chrome into `outFile`. */
async function renderVariant(chrome, variant, map, stats, outFile) {
  const g = L.geometry(variant);
  const solved = L.solve(g, map);
  if (solved.hits.length) console.warn(`⚠️  ${solved.hits.length} collisions on the map: ${solved.hits.join(', ')}`);
  const svg = await buildSvg(g, map, solved);
  const f = variant.footer;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Chivo; src: url(file://${fontPath}); font-weight: 100 900; }
html, body { margin: 0; }
.card { position: relative; width: ${variant.width}px; height: ${variant.height}px; overflow: hidden; font-family: Chivo, sans-serif;
  background: radial-gradient(circle at ${g.center.x}px ${g.center.y}px, ${BRAND.blueLightest} 0%, ${BRAND.blue} 45%, ${BRAND.blueDarkest} 100%); }
svg { position: absolute; left: 0; top: 0; }
.name { font-size: 10px; font-weight: 600; fill: #fff; paint-order: stroke; stroke: rgba(0,31,104,0.8); stroke-width: 2.5px; stroke-linejoin: round; }
.label { font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; fill: #fff; }
.group { font-size: ${variant.groupFont}px; font-weight: 800; letter-spacing: 0.14em; fill: #fff; }
.footer { position: absolute; left: 0; right: 0; bottom: 0; height: ${f.height}px; background: ${BRAND.blueDarkest}; color: #fff;
  display: flex; align-items: center; padding: 0 ${f.pad}px; box-sizing: border-box; }
.footer .logo { height: ${f.logo}px; }
.footer .title { margin-left: ${f.pad * 0.65}px; padding-left: ${f.pad * 0.65}px; border-left: 2px solid rgba(255,255,255,0.35); font-size: ${f.title}px; font-weight: 800; line-height: 1; }
.footer .title small { display: block; margin-top: 7px; font-size: ${f.stamp - 2}px; font-weight: 500; letter-spacing: 0.01em; opacity: 0.85; }
.footer .side { margin-left: auto; text-align: right; font-size: ${f.stamp}px; line-height: 1.5; }
.footer .side b { display: block; font-size: ${f.url}px; font-weight: 800; }
</style></head><body><div class="card">
<svg width="${variant.width}" height="${g.mapHeight}" viewBox="0 0 ${variant.width} ${g.mapHeight}">${svg}</svg>
<div class="footer"><img class="logo" src="file://${logoPath}"><div class="title">Ecosystem Map<small>${escapeHtml(variant.subtitle)}</small></div>
<div class="side"><b>cardano.org/apps</b>${escapeHtml(stampText(stats))}</div></div>
</div></body></html>`;

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ecosystem-map-'));
  try {
    const htmlFile = path.join(workDir, 'map.html');
    const pngFile = path.join(workDir, 'map.png');
    fs.writeFileSync(htmlFile, html);
    const result = spawnSync(
      chrome,
      [
        '--headless',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=2',
        `--window-size=${variant.width},${variant.height}`,
        // Lets fonts and icons settle before the capture.
        '--virtual-time-budget=8000',
        `--user-data-dir=${path.join(workDir, 'profile')}`,
        `--screenshot=${pngFile}`,
        `file://${htmlFile}`,
      ],
      { encoding: 'utf8' }
    );
    if (result.status !== 0 || !fs.existsSync(pngFile)) throw new Error(result.stderr || `Chrome exited with ${result.status}`);
    let image = sharp(pngFile);
    if (variant.resize) image = image.resize(variant.resize.width, variant.resize.height);
    await image.jpeg({ quality: 88, mozjpeg: true }).toFile(outFile);
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

async function main() {
  const { map, stats } = loadMap();

  if (process.argv.includes('--print-order')) {
    for (const group of map) {
      for (const block of group.blocks) {
        console.log(`${group.id}/${block.id}: ${block.apps.map(({ app }) => app.title).join(' | ')}`);
      }
    }
    return;
  }

  if (process.argv.includes('--check')) {
    let ok = true;
    for (const [name, variant] of Object.entries(L.VARIANTS)) {
      const { icon, hits } = L.solve(L.geometry(variant), map);
      console.log(`${name}: icon ${icon}px, ${hits.length} collisions`);
      hits.forEach((hit) => console.log(`  ${hit}`));
      if (hits.length) ok = false;
    }
    if (!ok) process.exitCode = 1;
    return;
  }

  // Layout first, so a map that no longer fits fails the build even when the images exist.
  for (const variant of Object.values(L.VARIANTS)) L.solve(L.geometry(variant), map);

  const jobs = [];
  for (const [name, variant] of Object.entries(L.VARIANTS)) jobs.push({ name, hash: await variantHash(name, variant, map) });
  const chrome = process.env.CI || process.env.NETLIFY ? null : findChrome();
  const render = chrome ? (name, file) => renderVariant(chrome, L.VARIANTS[name], map, stats, file) : null;
  await ensureEcosystemMap({
    jobs,
    outDir: OUT_DIR,
    metaFile: META_FILE,
    render,
    stamp: { epoch: stats.metadata.chainEpoch ?? null, date: stats.metadata.generated ?? null },
  });
}

module.exports = { ensureEcosystemMap, variantHash, parseCategories, loadMap, fileName, LAYOUT_VERSION };

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message || err);
    process.exit(1);
  });
}
