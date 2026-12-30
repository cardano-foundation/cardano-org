---
title: Stats Block
description: A section with a title, one large headline figure, and two smaller ones next to it, using the StatsBlock component on cardano.org.
---

import StatsBlock from '@site/src/components/Layout/StatsBlock';

## StatsBlock

`StatsBlock` is the Figma "Block / Stats": a large section title above a grid of [Stat Highlight Cards](./stat-highlight-card.md). The first item is a large card, the next ones are small cards stacked in a column beside it. Below 996px all cards stack in one column.

## When to use

- A section that proves a point with two or three headline figures, such as "Built and measured in the open" on the homepage.
- For one figure on its own, use a single [Stat Highlight Card](./stat-highlight-card.md).
- For four or more figures in equal columns, use [Stat Figure](./stat-figure.md) in a `StatStrip`.

## Basic Usage

```jsx
import StatsBlock from '@site/src/components/Layout/StatsBlock';
import { translate } from '@docusaurus/Translate';

<StatsBlock
  title={translate({ id: 'myPage.stats.title', message: 'Measured in the open.' })}
  items={[
    {
      tag: translate({ id: 'myPage.stats.tx.tag', message: 'TRANSACTIONS' }),
      description: translate({ id: 'myPage.stats.tx.text', message: 'Processed on Cardano mainnet since 2017.' }),
      value: '123M+',
    },
    {
      tag: translate({ id: 'myPage.stats.pools.tag', message: 'STAKE POOLS' }),
      description: translate({ id: 'myPage.stats.pools.text', message: 'Run by independent operators who secure the network.' }),
      value: '2,800+',
    },
    {
      tag: translate({ id: 'myPage.stats.papers.tag', message: 'RESEARCH PAPERS' }),
      description: translate({ id: 'myPage.stats.papers.text', message: 'Peer-reviewed studies that Cardano is built on.' }),
      value: '250+',
      art: '04',
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `node` | *required* | Section title. |
| `items` | `{ value, description, tag?, art? }[]` | `[]` | The figures in order, usually three. The first is the large card. `art` picks the [Gradient Art](./gradient-art.md) of that card. |
| `headingLevel` | `number` | `2` | Heading level of the title, 1 to 6. The look stays the same. |
| `theme` | `string` | `"auto"` | Theme of the cards. `"auto"` follows the site theme, `"dark"` keeps Obsidian cards in both themes, as on the homepage. The title follows the page. |
| `className` | `string` | - | Extra class on the section. |

## Live Preview

<div className="component-demo">

<StatsBlock
  title="Measured in the open."
  items={[
    { tag: 'TRANSACTIONS', description: 'Processed on Cardano mainnet since 2017.', value: '123M+' },
    { tag: 'STAKE POOLS', description: 'Run by independent operators who secure the network.', value: '2,800+' },
    { tag: 'RESEARCH PAPERS', description: 'Peer-reviewed studies that Cardano is built on.', value: '250+', art: '04' },
  ]}
/>

</div>

## Accessibility

- The title is a heading at `headingLevel`. Pick the level that fits the page outline.
- Each card reads its tag, description, and value in order.

## Translation

The title and every item text come translated from the caller. Values in the Figma design are examples, so pass real figures from the page.

## Styling

- The section has its own vertical padding, `--site-space-3xl` on wide screens and `--site-space-xl` below 996px. Place it in a [Boundary Box](./boundary-box.md) for the page width.
- `className` adjusts the outer spacing.

## Related components

- [Stat Highlight Card](./stat-highlight-card.md): the cards in the block.
- [Stat Figure](./stat-figure.md): smaller figures in a strip.
