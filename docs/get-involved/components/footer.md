---
title: Footer
description: The global cardano.org footer, a swizzled Docusaurus theme component whose links, social row, and legal links come from themeConfig.footer in docusaurus.config.js.
---

## Footer

The site footer appears on every page. It shows the Cardano logo with a short description, a "Follow Us & Get Involved" row of social icons, link columns (Entities, More, Support), a bottom bar with the copyright on the left and the legal links (Privacy, Terms, About) on the right, and a band of overlapping brand circles at the very bottom. Below `996px` everything stacks, the link columns become accordions with the first one open, and the legal links move above the copyright.

The footer is the Docusaurus theme component `Footer`, swizzled (ejected) into `src/theme/Footer`. Pages do not import it.

## When to use

- You never place the footer yourself. To change its links, edit `themeConfig.footer` in `docusaurus.config.js`.
- To invite readers to subscribe to the newsletter right above the footer, place [Subscribe](./subscribe.md) at the end of the page.

## Configuration

All links come from `themeConfig.footer.links`. Two columns are recognized by their `className` and rendered differently; every other column becomes a link column.

```js
footer: {
  style: 'dark',
  logo: { alt: 'Cardano', src: '/img/web2026/footer/logo.svg', href: '/', width: 326, height: 66 },
  links: [
    { title: 'Entities', items: [{ label: 'EMURGO', to: '/entities?tab=emurgo' }] },
    {
      title: 'Follow Us & Get Involved',
      className: 'footer-social',
      items: [{ label: 'Cardano on X', href: 'https://twitter.com/Cardano', icon: 'x' }],
    },
    {
      title: 'Legal',
      className: 'footer-legal',
      items: [{ label: 'Privacy', href: 'https://cardanofoundation.org/en/privacy' }],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Cardano`,
},
```

| Setting | Description |
|------|-------------|
| `logo.src` | A single-color SVG. It is drawn as a mask in the primary text color, so it is Obsidian in light mode and Clarity in dark mode. `logo.alt` is its accessible name, `logo.href` makes it a link. |
| Link column | `title` and `items` with `label` and `to` (internal) or `href` (external). Keep it to three columns, the desktop layout is made for three. |
| `className: 'footer-social'` | The social row. Each item needs `href`, `label` (the accessible name, not shown), and `icon`: `x`, `facebook`, `linkedin`, `telegram`, or `reddit`. The icons are in `static/img/web2026/footer/`. |
| `className: 'footer-legal'` | The legal links in the bottom bar, separated by bullets. The column `title` names the list for screen readers and is not shown. |
| `copyright` | Plain text on the left of the bottom bar. |

Without a live preview: the footer is at the bottom of this page.

## Accessibility

- The footer is a `footer` landmark, the link columns sit in a `nav` named "Footer".
- On mobile each column title is a `button` with `aria-expanded` and `aria-controls`. On desktop the titles are plain text and the buttons are not displayed, so each title is announced once.
- Social icons are links whose accessible name is the item `label`. The icons are decorative.
- The brand circles are decorative (`aria-hidden`). The chevron turn uses the motion tokens, so it stops with reduced motion.

## Translation

- Column titles, link labels, the logo `alt`, and the copyright are translated through Docusaurus's theme translations (`i18n/<locale>/docusaurus-theme-classic/footer.json`), generated from the configuration.
- The component translates two strings itself: `theme.footer.description` (the text under the logo) and `theme.footer.linksLabel` (the name of the link navigation).

## Styling

- Styles live in `src/theme/Footer/styles.module.css` and use the semantic tokens (`--site-surface-page`, `--site-text-primary`, `--site-text-secondary`, `--site-text-accent` for hover, `--site-border`), so the footer follows light and dark mode.
- The brand circles use the fixed brand colors (`--site-photon`, `--site-purple`, `--site-cardano-blue`, `--site-obsidian`). The glass circles blur the circles behind them and get a light frost in dark mode. Their positions are in `src/theme/Footer/BrandCircles/index.js`, in px from the left edge of the Figma frames. The circles keep their Figma size at every width: narrower screens crop the row, and screens wider than 1440px continue the Figma pattern, which repeats every 1412.5px.

## Related components

- [Subscribe](./subscribe.md): the newsletter band that sits directly above the footer.
- [Follow Cardano](./follow-cardano.md): a title with icon links to all of Cardano's social channels, for use inside a page.
