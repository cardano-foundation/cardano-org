/**
 * File names of the Open Graph cards in src/data/ogCards.js, shared by
 * OpenGraphInfo (in the browser and the server render) and by
 * scripts/generate-og-cards.js and scripts/check-og-cards.js (in Node).
 */
const cards = require('../data/ogCards');

// Bump after a change to scripts/og-card/template.html or the render
// settings, so every card is rendered again under a new file name.
const TEMPLATE_VERSION = 1;

/** Site path of the folder with the cards, below static/. */
const CARDS_PATH = '/img/og/pages/';

const ART_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

/** '/' stays '/', '/learn/' becomes '/learn'. */
function normalizePath(path) {
  const trimmed = path.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

// FNV-1a, 32 bits: small, stable, and the same in Node and the browser.
function hash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/** File name of a card, like "learn-1a2b3c4d.jpg" ("home-..." for '/'). */
function ogCardFileName(card) {
  const path = normalizePath(card.path);
  const slug = path === '/' ? 'home' : path.slice(1).replace(/\//g, '-');
  const key = [TEMPLATE_VERSION, path, card.title, card.eyebrow || '', card.art || 'A'].join('\0');
  return `${slug}-${hash(key)}.jpg`;
}

/** Site path of the card for a route path, or undefined without a card. */
function ogCardForPath(routePath) {
  const path = normalizePath(routePath);
  const card = cards.find((entry) => normalizePath(entry.path) === path);
  return card ? CARDS_PATH + ogCardFileName(card) : undefined;
}

module.exports = {
  cards,
  TEMPLATE_VERSION,
  CARDS_PATH,
  ART_LETTERS,
  normalizePath,
  ogCardFileName,
  ogCardForPath,
};
