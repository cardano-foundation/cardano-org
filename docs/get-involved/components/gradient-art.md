---
title: Gradient Art
description: Decorative discs and arcs in brand blues with a light grain, from the Figma Gradient Art set, using the GradientArt component on cardano.org.
---

import GradientArt from '@site/src/components/Layout/GradientArt';

## GradientArt

`GradientArt` draws one composition from the Figma "Hero / Gradient Art" set: overlapping discs, arcs, and bands in brand blues with a light film grain. The box keeps the 859 by 459 ratio of the Figma frame and fills the width it is given, so the card or banner around it decides the size and the crop. The artwork is decorative and hidden from screen readers.

## When to use

- Artwork in a card header or a card background, as in [Stat Highlight Card](./stat-highlight-card.md) and the Use Case card.
- Artwork in a banner that crops it with `overflow: hidden`.
- For a page hero with its own banner image, use [Site Hero](./site-hero.md) instead.

## Basic Usage

```jsx
import GradientArt from '@site/src/components/Layout/GradientArt';
import styles from './styles.module.css';

<div className={styles.header}>
  <GradientArt art="01" surface="page" className={styles.art} />
</div>
```

```css
.header {
  position: relative;
  height: 228px;
  overflow: hidden;
}

.art {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `art` | `string` | `"01"` | Composition from the Figma set: `"01"` (three discs), `"02"` (the Hero Shape circles, used on the fees explainer card), `"04"` (a grid of discs and bands), `"05"` (concentric arcs), or `"06"` (one large disc, used on the "In plain terms" banner). |
| `background` | `string` | `"auto"` | `"auto"` follows the site theme. `"light"` or `"dark"` forces the variant for a light or a dark surface, for example on a banner that keeps its color in both themes. |
| `surface` | `string` | `"none"` | `"none"` leaves the box transparent. `"page"` paints it in the page color, so the grain blends as on the Figma frame. Use `"page"` on cards with the page background. |
| `clip` | `boolean` | `true` | Crop the shapes to the box. With `false` the shapes run past the box, as in Figma frames with "Clip content" off, and the container crops them, as on the Stat Highlight cards. |
| `className` | `string` | - | Extra class on the art box, for size and position. |

## Live Preview

<div className="component-demo">

<div style={{position: 'relative', height: '228px', overflow: 'hidden', borderRadius: '14px'}}>
  <GradientArt art="01" surface="page" />
</div>

</div>

## Variants

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem'}}>
  <GradientArt art="01" surface="page" />
  <GradientArt art="04" surface="page" />
  <GradientArt art="05" surface="page" />
</div>

## Accessibility

- The box has `aria-hidden="true"` and every image has an empty `alt`, so screen readers skip the artwork.
- The artwork does not move.

## Translation

The component has no text.

## Styling

- Size and position the box with `className`. The layers are placed in percentages of the box, so they scale with its width.
- With `clip={false}`, give the container `overflow: hidden`. With `surface="page"`, the page color also runs past the box, so the grain looks the same across the container.
- The colors of the shapes stay the same in both themes. Shapes filled with the page color have a light and a dark file and switch with the theme, unless `background` forces one.
- The files live in `static/img/web2026/cards/art/`. A new composition is one more entry in the `ARTS` object in the component.

## Related components

- [Stat Highlight Card](./stat-highlight-card.md): a headline figure on top of the artwork.
- [Site Hero](./site-hero.md): the page hero with its own banner.
