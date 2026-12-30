/**
 * Checks the Open Graph cards of src/data/ogCards.js: every entry has a path, a title and a
 * valid artwork letter, no path is listed twice, every card is rendered and committed in
 * static/img/og/pages, and that folder holds no other files. A missing card is rendered with
 * `yarn build-og-cards` (needs a local Chrome).
 *
 * Exits non-zero on any problem so CI blocks it.
 */
const fs = require('node:fs');
const path = require('node:path');
const { cards, CARDS_PATH, ART_LETTERS, normalizePath, ogCardFileName } = require('../src/utils/ogCards.js');

const cardsDir = path.join(__dirname, '..', 'static', CARDS_PATH);
const problems = [];
const seen = new Set();
const expected = new Set();

for (const card of cards) {
  const label = card.path || JSON.stringify(card);
  if (typeof card.path !== 'string' || !card.path.startsWith('/')) problems.push(`${label}: path must start with /`);
  if (typeof card.title !== 'string' || card.title.trim() === '') problems.push(`${label}: title is missing`);
  if (card.art && !ART_LETTERS.includes(card.art)) problems.push(`${label}: art must be one of ${ART_LETTERS.join(', ')}`);
  if (typeof card.path === 'string') {
    const key = normalizePath(card.path);
    if (seen.has(key)) problems.push(`${label}: listed twice`);
    seen.add(key);
    const fileName = ogCardFileName(card);
    expected.add(fileName);
    if (!fs.existsSync(path.join(cardsDir, fileName))) {
      problems.push(`${label}: card ${fileName} is missing, run yarn build-og-cards and commit it`);
    }
  }
}

if (fs.existsSync(cardsDir)) {
  for (const name of fs.readdirSync(cardsDir)) {
    if (!expected.has(name)) problems.push(`static${CARDS_PATH}${name} belongs to no entry, run yarn build-og-cards to remove it`);
  }
}

if (problems.length > 0) {
  console.error(`check-og-cards: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-og-cards: ok (${cards.length} cards)`);
