//
// Renders the Open Graph cards of the pages in src/data/ogCards.js into static/img/og/pages,
// from scripts/og-card/template.html. Run by `yarn start` and `yarn build`, or on its own
// with `yarn build-og-cards`.
//
// A card is only rendered when its file (named with a hash of the entry, see
// src/utils/ogCards.js) does not exist yet, so the cards are committed to the repo and a
// build without changes renders nothing. Cards of removed or edited entries are deleted.
// Rendering needs a local Chrome. On CI and Netlify, or when no Chrome is found, missing
// cards are reported and `yarn test` (scripts/check-og-cards.js) fails until they are
// rendered locally and committed.
//

const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');
const { findLocalChrome, screenshot, escapeHtml } = require('./lib/app-og-cards.js');
const { cards, CARDS_PATH, ogCardFileName } = require('../src/utils/ogCards.js');

const siteDir = path.join(__dirname, '..');
const cardsDir = path.join(siteDir, 'static', CARDS_PATH);
const template = fs.readFileSync(path.join(__dirname, 'og-card/template.html'), 'utf8');
const fontPath = path.join(siteDir, 'static/fonts/Chivo-VariableFont_wght.ttf');
const logoPath = path.join(siteDir, 'static/img/web2026/nav/logo-dark.svg');
const artPath = (letter) => path.join(siteDir, `static/img/web2026/hero/art-${letter.toLowerCase()}-brand.webp`);

async function renderCard(chrome, card, fileName, workDir) {
  const vars = {
    FONT: `file://${fontPath}`,
    LOGO: `file://${logoPath}`,
    ART: `file://${artPath(card.art || 'A')}`,
    EYEBROW: card.eyebrow ? `<div class="eyebrow">${escapeHtml(card.eyebrow)}</div>` : '',
    TITLE: escapeHtml(card.title),
  };
  const base = path.join(workDir, fileName.replace(/\.jpg$/, ''));
  fs.writeFileSync(`${base}.html`, template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key]));
  screenshot(chrome, `${base}.html`, `${base}.png`, { width: 1200, height: 630 });
  await sharp(`${base}.png`).jpeg({ quality: 85, mozjpeg: true }).toFile(path.join(cardsDir, fileName));
}

async function main() {
  fs.mkdirSync(cardsDir, { recursive: true });
  const expected = new Map(cards.map((card) => [ogCardFileName(card), card]));
  const missing = [...expected].filter(([fileName]) => !fs.existsSync(path.join(cardsDir, fileName)));

  if (missing.length > 0) {
    const chrome = findLocalChrome();
    if (!chrome) {
      console.warn(
        `⚠️  ${missing.length} page OG card(s) missing, run yarn build-og-cards locally with Chrome installed: ` +
          missing.map(([fileName]) => fileName).join(', ')
      );
    } else {
      const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'page-og-'));
      try {
        for (const [fileName, card] of missing) {
          await renderCard(chrome, card, fileName, workDir);
          console.log(`   Rendered OG card ${fileName}`);
        }
      } finally {
        fs.rmSync(workDir, { recursive: true, force: true });
      }
    }
  }

  // Drop cards of removed entries and of entries whose text changed.
  for (const name of fs.readdirSync(cardsDir)) {
    if (!expected.has(name)) fs.unlinkSync(path.join(cardsDir, name));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
