---
title: Feature Card
description: A numbered concept card with an eyebrow, a title, and body text, using the FeatureCard component on cardano.org.
---

import FeatureCard from '@site/src/components/Layout/FeatureCard';

## FeatureCard

`FeatureCard` is the Figma "Card / Feature": a bordered card with an eyebrow and a brand dot on the left of the top row, a number on the right, then a title and body text. It is made for a grid or a carousel of features that read in order.

## When to use

- A short series of concepts, each with a few sentences, such as the parts of the protocol.
- For a card that links to a page, use [Learn Link Card](./learn-link-card.md).
- For numbered rows with an icon instead of cards, use [Proof Points List](./proof-points-list.md).

## Basic Usage

```jsx
import FeatureCard from '@site/src/components/Layout/FeatureCard';
import Translate, { translate } from '@docusaurus/Translate';

<FeatureCard
  eyebrow={translate({ id: 'myPage.features.consensus.eyebrow', message: 'Consensus' })}
  number="01"
  title={translate({ id: 'myPage.features.consensus.title', message: 'Consensus: Ouroboros' })}
>
  <Translate id="myPage.features.consensus.text">
    Cardano's proof-of-stake protocol, built on peer-reviewed research.
  </Translate>
</FeatureCard>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `node` | *required* | Card title. |
| `eyebrow` | `node` | - | Short label next to the dot, shown in uppercase. |
| `number` | `node` | - | Position in the series, for example "01". |
| `children` | `node` | - | Body text. |
| `headingLevel` | `number` | `3` | Heading level of the title, 1 to 6. The look stays the same. |
| `bodyTone` | `"secondary"` \| `"primary"` | `"secondary"` | Color of the body text. `"primary"` sets it in the primary text color, as on /stablecoins. |
| `className` | `string` | - | Extra class on the card. |

## Live Preview

<div className="component-demo">

<div style={{maxWidth: '411px'}}>
  <FeatureCard eyebrow="Consensus" number="01" title="Consensus: Ouroboros">
    Quisque dolor nulla, placerat vitae tristique eu, nulla hendrerit a dui. Pellentesque id iaculis risus, ac egestas nulla.
  </FeatureCard>
</div>

</div>

## Accessibility

- The title is a heading at `headingLevel`, 3 by default. Pick the level that fits the page outline.
- The card is not interactive.

## Translation

The eyebrow, title, and body come translated from the caller. The number is plain text. A long eyebrow wraps between its words onto more lines, with the dot kept beside the first line.

## Styling

- The card uses the page background and `--site-border`. The body text uses `--site-text-secondary` in both themes, or `--site-text-primary` with `bodyTone="primary"`.
- Below 996px the card has less padding, a smaller gap, and a 10px radius, as in the Figma mobile card.
- `className` sets the width or the height in a layout of your own. Cards in a [Grid](./grid.md) row share the row height.

## Related components

- [Learn Link Card](./learn-link-card.md): a numbered card that links to a page.
- [Proof Points List](./proof-points-list.md): numbered rows with an icon.
- [Grid](./grid.md): lays out a set of cards.
