---
title: Link Card Row
description: End a page with a row of link cards that point to related pages, using the LinkCardRow component on cardano.org.
---

import LinkCardRow from '@site/src/components/Layout/LinkCardRow';

## LinkCardRow

`LinkCardRow` shows a row of cards of equal width, each one a link to a related page. Every card is a compact [Learn Link Card](./learn-link-card.md): an arrow in the top right and the label at the bottom, with an optional number and description. The cards wrap onto more rows on narrow screens and lift slightly on hover. `/governance/accountability` and `/governance/treasury` end with one.

## When to use

- A short list of "where to go next" links at the end of a page, three or four is the usual count.
- For a learning path with illustrations, use [Learn Link Cards](./learn-link-card.md) in a [Grid](./grid.md).
- For a single call to action with a button, use a [Page CTA](./page-cta.md).

## Basic Usage

```jsx
import LinkCardRow from '@site/src/components/Layout/LinkCardRow';
import { translate } from '@docusaurus/Translate';

<LinkCardRow
  items={[
    { to: '/constitution', label: translate({ id: 'myPage.out.constitution', message: 'Read the full Constitution' }) },
    { to: '/governance/delegate', label: translate({ id: 'myPage.out.delegate', message: 'Choose or change your DRep' }) },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `{ to, label, number?, description? }[]` | *required* | The cards in order. `to` is the link target, also used as the React key, so keep it unique in a row. `label` is the translated text. `number` and `description` are optional and show as on a [Learn Link Card](./learn-link-card.md). An empty array renders an empty row. |
| `className` | `string` | - | Extra class on the row. |

## Live Preview

<LinkCardRow
  items={[
    { to: '/constitution', label: 'Read the full Constitution' },
    { to: '/governance/delegate', label: 'Choose or change your DRep' },
    { to: '/insights/governance-actions', label: 'Explore governance action charts' },
  ]}
/>

## Notes

- Cards are at least 240px wide and share the row equally, so a row holds up to five cards on a desktop screen. Four cards that do not fit one row stand two by two.
- The label is not a heading, so a row of links does not add to the page outline.
- `to` goes through Docusaurus `Link`, so site paths and hash links work in every locale and external URLs open in a new tab.
- The row takes `items` instead of children, because every card has the same look and only target and text change.
- On hover a card lifts by 2px. With reduced motion it does not move.
