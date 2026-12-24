---
title: Highlight Callout
description: Set a short explainer, such as "In plain terms", apart from the page copy with an eyebrow, a large statement, and gradient artwork, using the HighlightCallout component.
---

import HighlightCallout from '@site/src/components/Layout/HighlightCallout';
import { FaShieldAlt } from 'react-icons/fa';

## HighlightCallout

A rounded explainer from the Figma "Banner / Explainer" and "Banner / Explainer Card" sets. It shows an optional all-caps eyebrow and a short statement at the Headline 4 size on the raised surface, with gradient artwork cropped in the bottom right corner. The `card` layout is the 519px card for a column next to body copy.

## When to use

- A one or two sentence summary of a section, such as "In plain terms" or "Why it matters".
- A card-sized explainer next to body copy (`layout="card"`).
- For a call to action with a button, use [Page CTA](./page-cta.md).

## Basic Usage

```jsx
import HighlightCallout from '@site/src/components/Layout/HighlightCallout';
import { translate } from '@docusaurus/Translate';

<HighlightCallout eyebrow={translate({ id: 'myPage.explainer.eyebrow', message: 'In plain terms' })}>
  {translate({ id: 'myPage.explainer.text', message: 'Cardano is a technology that lets people manage and exchange value.' })}
</HighlightCallout>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `node` | *required* | The statement, as text or paragraphs. |
| `eyebrow` | `node` | - | All-caps label above the statement. |
| `icon` | `node` | - | Decorative icon above the eyebrow and statement, in the accent color. |
| `theme` | `string` | `"default"` | `"default"` sits on the raised surface and follows the site theme. `"brand"` sits on Cardano Blue with a Photon eyebrow. |
| `layout` | `string` | `"banner"` | `"banner"` is the full-width strip, `"card"` the 519px card. |
| `art` | `string` | `"06"` (banner), `"05"` (card) | [Gradient Art](./gradient-art.md) composition in the corner: `"01"`, `"02"`, `"04"`, `"05"`, `"06"`, or `"none"`. Pick the one the Figma instance uses: the stablecoins explainers use `"05"`, the fees card `"02"`. |
| `artImage` | `string` | - | Path of a one-off artwork image for a page comp with its own art, such as the "In plain terms" card on /what-is-cardano. It replaces the Gradient Art in the bottom right corner (479px wide on the card, 300px on phones). Use a file with a transparent background, so it works in both themes. |
| `className` | `string` | - | Extra class on the root element. |

## Live Preview

<HighlightCallout eyebrow="In plain terms">
  Cardano is a technology that lets people manage and exchange value, identity and governance over the internet, with rules that everyone can inspect and nobody can quietly change.
</HighlightCallout>

## Variants

### Brand

<HighlightCallout eyebrow="In plain terms" theme="brand">
  Cardano is a technology that lets people manage and exchange value, identity and governance over the internet, with rules that everyone can inspect and nobody can quietly change.
</HighlightCallout>

### Card

<HighlightCallout layout="card" eyebrow="Size not steps:">
  A large but simple transaction can cost more than a small transaction that runs a script, because the fee formula weights the bytes you add to the ledger.
</HighlightCallout>

### Card with art 02

<HighlightCallout layout="card" art="02" eyebrow="Size not steps:">
  A large but simple transaction can cost more than a small transaction that runs a script, because the fee formula weights the bytes you add to the ledger.
</HighlightCallout>

### With an icon

<HighlightCallout icon={<FaShieldAlt />}>
  Together, they represent, validate, and safeguard Cardano governance. No single group can make decisions alone.
</HighlightCallout>

## Accessibility

- The callout is a plain block of text. Put a heading before it if the section needs one.
- The icon and the artwork are hidden from screen readers.
- Links in the `brand` theme are underlined in the text color and show a focus outline in that color.

## Translation

- The consumer passes `eyebrow` and `children` already translated.
- The component has no text of its own.

## Styling

- Colors come from `--site-surface-raised` and `--site-text-primary`, so the default theme works in light and dark mode. The `brand` theme keeps Cardano Blue in both.
- In the `card` layout the eyebrow is in the accent color (`--site-text-accent`); the `brand` theme keeps it in Photon.
- A grain layer covers the whole surface, as in Figma.
- On phones the callout gets a smaller radius and padding, and the artwork shrinks to half size.

## Related components

- [Gradient Art](./gradient-art.md): the artwork in the corner.
- [Page CTA](./page-cta.md): a banner with a button.
