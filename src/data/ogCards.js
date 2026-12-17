/**
 * Open Graph cards: the share images of the pages listed here, in the Web
 * 2026 design (the page hero's blue band with its artwork, the logo, an
 * optional eyebrow, and the title). One entry per page:
 *
 *   path     Route of the page without the locale, like '/learn' ('/' is
 *            the homepage).
 *   title    Card title, one to three lines. The text shrinks to fit.
 *   eyebrow  Optional short label above the title, in Photon.
 *   art      Optional hero artwork, 'A' to 'H' as in SiteHero
 *            (static/img/web2026/hero/art-<letter>-brand.webp). Default 'A'.
 *
 * `yarn build-og-cards` (part of `yarn start` and `yarn build`) renders a
 * missing card into static/img/og/pages with a local Chrome; commit the new
 * file. The file name carries a hash of the entry, so an edited entry gets a
 * new file and share previews never show a stale card. A page that renders
 * <OpenGraphInfo /> without `pageName` or `image` uses its card.
 * Documentation: docs/get-involved/components/open-graph-info.md
 *
 * The cards are in English for every locale.
 */
module.exports = [
  {path: '/', title: 'Made for trust. Built to last.', art: 'A'},
  {path: '/what-is-cardano', eyebrow: 'Learn', title: 'What is Cardano?', art: 'A'},
  {path: '/learn', eyebrow: 'Discover Cardano', title: 'Learn Cardano', art: 'F'},
  {path: '/fees-and-transactions', eyebrow: 'Learn', title: 'Cardano Fees & Transaction Model', art: 'C'},
  {path: '/get-started', eyebrow: 'Learn', title: 'Get started with Cardano', art: 'G'},
  {path: '/stablecoins', eyebrow: 'Ecosystem', title: 'Stablecoins on Cardano', art: 'A'},
  {path: '/brand-assets', eyebrow: 'Brand assets', title: 'Cardano Brand Kit', art: 'B'},
];
