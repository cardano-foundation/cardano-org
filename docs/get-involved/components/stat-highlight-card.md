---
title: Stat Highlight Card
description: Show one headline figure with a tag, a line of context, and gradient artwork, using the StatHighlightCard component on cardano.org.
---

import StatHighlightCard from '@site/src/components/Layout/StatHighlightCard';

## StatHighlightCard

`StatHighlightCard` is the Figma "Card / Stat Highlight": a bordered card with gradient artwork, a tag in a pill, one line of context, and a very large value at the bottom. It comes in a large and a small size, made to sit together in a [Stats Block](./stats-block.md). Below 996px both sizes become the same compact card.

## When to use

- One to three headline figures that carry a section, such as the number of transactions or stake pools.
- For the usual layout of one large and two small cards with a section title, use [Stats Block](./stats-block.md).
- For a row of smaller figures in equal columns, or live figures that count up, use [Stat Figure](./stat-figure.md).

## Basic Usage

```jsx
import StatHighlightCard from '@site/src/components/Layout/StatHighlightCard';
import { translate } from '@docusaurus/Translate';

<StatHighlightCard
  size="small"
  tag={translate({ id: 'myPage.stats.pools.tag', message: 'STAKE POOLS' })}
  description={translate({ id: 'myPage.stats.pools.text', message: 'Run by independent operators who secure the network.' })}
  value="2,800+"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `node` | *required* | The formatted figure, for example "123M+". |
| `description` | `node` | *required* | What the figure counts, one short sentence. |
| `tag` | `node` | - | Short label in a pill above the description. |
| `size` | `string` | `"large"` | `"large"` or `"small"`. |
| `art` | `string` | `"05"` on large, `"01"` on small | [Gradient Art](./gradient-art.md) composition (`"01"`, `"02"`, `"04"`, or `"05"`), or `"none"` for no artwork. |
| `theme` | `string` | `"auto"` | `"auto"` follows the site theme. `"dark"` keeps the Obsidian card in both themes, as on the cream homepage in the Figma design. |
| `className` | `string` | - | Extra class on the card. |

## Live Preview

<div className="component-demo">

<div style={{display: 'grid', gap: '1rem', maxWidth: '560px'}}>
  <StatHighlightCard size="small" tag="STAKE POOLS" description="Run by independent operators who secure the network." value="2,800+" />
  <StatHighlightCard size="small" art="02" tag="RESEARCH PAPERS" description="Peer-reviewed studies that Cardano is built on." value="250+" />
</div>

</div>

## Accessibility

- The description and the value are paragraphs and read in that order. Put a heading above the cards, as [Stats Block](./stats-block.md) does.
- The artwork is hidden from screen readers.

## Translation

The tag, description, and value come translated from the caller. The component translates nothing itself.

## Styling

- The card uses the page background, `--site-border`, and the text tokens, so it follows the theme. With `theme="dark"` the card sets the dark values of those tokens on itself, so the tag, text, and artwork stay dark on a light page.
- The artwork runs past its frame and the card crops it, as in Figma. On wide screens it keeps the size of the design and stays anchored to the right edge of the card; below 996px it scales with the card.
- On wide screens the value is 170px (large) or 90px (small), and it shrinks with the viewport below 1280px. Below 996px it uses `--site-fs-stat`.
- `className` sets the outer spacing or the height of the card in a layout of your own.

## Related components

- [Stats Block](./stats-block.md): a section title with one large and two small cards.
- [Stat Figure](./stat-figure.md): smaller figures in a strip, or the Card / Stat look.
- [Gradient Art](./gradient-art.md): the artwork behind the figure.
