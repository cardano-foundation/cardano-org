---
title: Open Graph Info
description: Add Open Graph and Twitter card meta tags to a page with the OpenGraphInfo component on cardano.org.
---

import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";

## Open Graph Info

`<OpenGraphInfo>` adds the social-sharing meta tags (Open Graph and Twitter card) for a page, so a link to it shows a proper preview image, title, and description when shared. Add it once near the top of a React page.

## Basic Usage

Generated card, or the site-wide default image when the page has no card (see [Generated cards](#generated-cards)):

```jsx
<OpenGraphInfo />
```

Page-specific image:

```jsx
<OpenGraphInfo pageName="apps" />
```

With title and description:

```jsx
<OpenGraphInfo
  pageName="apps"
  title="Cardano Apps and dApps"
  description="Discover curated apps live on Cardano mainnet today."
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pageName` | `string` | none | Base name of the preview image. Resolves to `static/img/og/<pageName>.jpg`. Without it, the page uses its generated card, or the site-wide `static/img/og/default.jpg` when it has none. |
| `image` | `string` | none | Site path to a preview image outside `static/img/og/`, for example `/img/insights/supply.png`. Overrides `pageName`. |
| `title` | `string` | none | Sets `og:title` and `twitter:title`. Omit to leave the page's own title. |
| `description` | `string` | none | Sets `og:description` and `twitter:description`. |
| `type` | `string` \| `null` | `website` | Value of `og:type`. Pass `null` to leave it to the theme, as blog posts do so they keep `article`. |

## Generated cards

Pages in the Web 2026 design get a generated share card instead of a hand-made image: the hero's blue band with its artwork, the Cardano logo, an optional eyebrow, and the page title, at 1200 x 630.

1. Add one entry for the page to `src/data/ogCards.js`:

   ```js
   {path: '/learn', eyebrow: 'Discover Cardano', title: 'Learn Cardano', art: 'F'},
   ```

   `path` is the route without the locale (`'/'` for the homepage), `title` fits on up to three lines (the text shrinks to fit), `eyebrow` is optional, and `art` picks the hero artwork `A` to `H` (default `A`).
2. Render `<OpenGraphInfo />` on the page without `pageName` or `image`.
3. Run `yarn build-og-cards` (also part of `yarn start` and `yarn build`). It renders the missing card into `static/img/og/pages/` with a local Chrome. Commit the new file.

The file name carries a hash of the entry, so an edited entry gets a new file and share previews never show a stale card. The script deletes the files of removed or edited entries. `yarn test` (`scripts/check-og-cards.js`) fails when a card is missing, so CI catches a forgotten render. The template is `scripts/og-card/template.html`; after a change to it, bump `TEMPLATE_VERSION` in `src/utils/ogCards.js` so every card is rendered again. The cards are in English for every locale.

## Notes

- An image is picked in this order: `image`, then `pageName`, then the page's generated card, then `static/img/og/default.jpg`.
- With `pageName`, the preview image **must** live in `static/img/og/` and be a `.jpg` named exactly `<pageName>.jpg`. Use `image` for any other location.
- `og:image` and `twitter:image` use the same file, there is no separate Twitter image.
- `og:type` is always `website` and `twitter:card` is always `summary_large_image`. Neither is configurable.
- The canonical `og:url` is derived automatically from the current path, and `og:site_name` from the site config. You do not set these.
- Use `summary_large_image` previews, so design the image for a wide 1.91:1 crop.
