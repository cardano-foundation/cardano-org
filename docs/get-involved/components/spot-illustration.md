---
title: Spot Illustration
description: Show a square illustration from the Figma Illustration / Spot or Illustration / Hero Spot set, picked by number, using the SpotIllustration component on cardano.org.
---

import SpotIllustration from '@site/src/components/Layout/SpotIllustration';

## SpotIllustration

A square illustration from the Figma "Illustration / Spot" set (01 to 06, on the Clarity page color) or the "Illustration / Hero Spot" set (01 to 30, on Cardano Blue). The background color is part of the image. It fills the width it is given, up to 600px.

## When to use

- A visual accent next to a short text block, a step, or a card on a surface of the same color as the illustration.
- For a call to action banner with an illustration, use [Page CTA](./page-cta.md), which places its own.
- For abstract artwork that blends with the surface, use [Gradient Art](./gradient-art.md).

## Basic Usage

```jsx
import SpotIllustration from '@site/src/components/Layout/SpotIllustration';
import styles from './styles.module.css';

<SpotIllustration set="hero" illustration="12" className={styles.illustration} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `illustration` | `string` \| `number` | `"01"` | Number of the illustration in its set. Out-of-range numbers use the nearest one. |
| `set` | `string` | `"spot"` | `"spot"` for Illustration / Spot (01 to 06), `"hero"` for Illustration / Hero Spot (01 to 30). |
| `alt` | `string` | `""` | Text alternative. Leave it empty when the illustration is decorative. |
| `className` | `string` | - | Extra class on the image, for size and position. |

## Live Preview

<div className="component-demo">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem'}}>
  <SpotIllustration illustration="01" />
  <SpotIllustration illustration="02" />
  <SpotIllustration illustration="03" />
  <SpotIllustration set="hero" illustration="01" />
  <SpotIllustration set="hero" illustration="12" />
  <SpotIllustration set="hero" illustration="24" />
</div>

</div>

## Accessibility

- With an empty `alt`, the image is hidden from screen readers. Pass `alt` when the illustration carries meaning.
- The image loads lazily.

## Translation

- Pass `alt` already translated.

## Styling

- The files are `spot-01.webp` to `spot-06.webp` and `hero-spot-01.webp` to `hero-spot-30.webp` in `static/img/web2026/illustrations/`, 600px square.
- The background does not change with the theme, so the image shows as a tile on other surfaces. Round its corners with `className` if needed.

## Related components

- [Page CTA](./page-cta.md): banner with a spot illustration.
- [Gradient Art](./gradient-art.md): abstract artwork for cards and banners.
