---
title: Learn Link Card
description: A link card to a topic page with a number, an arrow, a title, a short description, and an illustration, using the LearnLinkCard component on cardano.org.
---

import LearnLinkCard from '@site/src/components/Layout/LearnLinkCard';

## LearnLinkCard

`LearnLinkCard` is the Figma "Card / Learn Link": a card that links to a topic page as a whole. It has a number and an arrow in the top row and a title with a one-line description at the bottom. The `default` variant sits on the page surface with a small illustration on the right. The `brand` variant is Cardano Blue with its own illustration and grain.

## When to use

- A learning path or a set of topic pages, such as "What is Cardano?" on `/learn`.
- A short row of "where to go next" links at the end of a page. [Link Card Row](./link-card-row.md) lays out compact Learn Link Cards for this.
- For a card with body text that does not link, use [Feature Card](./feature-card.md).

## Basic Usage

```jsx
import LearnLinkCard from '@site/src/components/Layout/LearnLinkCard';
import { translate } from '@docusaurus/Translate';

<LearnLinkCard
  to="/what-is-cardano"
  number="01"
  title={translate({ id: 'myPage.learn.what.title', message: 'What is Cardano?' })}
  description={translate({ id: 'myPage.learn.what.text', message: 'The platform in plain terms.' })}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `to` | `string` | *required* | Link target. Site paths and external URLs both work. |
| `title` | `node` | *required* | Card title. |
| `description` | `node` | - | One line below the title. |
| `number` | `node` | - | Position in a learning path, for example "01". |
| `variant` | `string` | `"default"` | `"default"` or `"brand"`. |
| `illustration` | `boolean \| string` | `true` | `true` shows the variant's own illustration, `false` none. A Hero Spot number from `"01"` to `"30"` (the set that [Spot Illustration](./spot-illustration.md) renders with `set="hero"`) or an image path shows that image in the bottom right corner instead. |
| `compact` | `boolean` | `false` | Height follows the content, for rows of short links. |
| `headingLevel` | `number` | `3` | Heading level of the title, 1 to 6, or `0` for no heading. The look stays the same. |
| `className` | `string` | - | Extra class on the card. |

## Live Preview

<div className="component-demo">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem'}}>
  <LearnLinkCard to="/what-is-cardano" number="01" title="What is Cardano?" description="The platform in plain terms." />
  <LearnLinkCard to="/what-is-cardano" number="01" title="What is Cardano?" description="The platform in plain terms." variant="brand" />
  <LearnLinkCard to="/how-cardano-works" number="02" title="How Cardano works" description="Consensus, ledger, tokens, programs and upgrades, step by step." variant="brand" illustration="15" />
</div>

</div>

## Variants

- `default`: page background with a border, raised surface in dark mode. The border turns to the accent color on hover.
- `brand`: Cardano Blue with grain and the brand illustration. On wide screens it has no arrow, as in Figma. Below 996px it shows the arrow and a smaller illustration.
- `illustration="15"`: a Hero Spot instead of the built-in illustration. The Hero Spots are drawn on Cardano Blue, so they belong on the `brand` variant. `/learn` sets one per topic in `src/data/learningPath.js`, a different one for each card. A brand card with a Hero Spot keeps its wide-screen layout on phones too: no arrow and a text column next to the illustration. In a narrow card (under about 385px, such as on phones or in a row at 1024px) the illustration shrinks from 192px to 128px and the text wraps earlier, so the shapes stay clear of the words.
- `compact`: no fixed height. [Link Card Row](./link-card-row.md) uses it without illustration and heading.

## Accessibility

- The whole card is one link with the global focus ring. Its name is the card text.
- The title is a heading at `headingLevel`. Use `0` in rows of links that are not part of the page outline.
- The arrow and the illustration are decorative and hidden from screen readers.
- The hover transition is off for readers who prefer reduced motion.

## Translation

The title and the description come translated from the caller. The component translates nothing itself.

## Styling

- The card is at least 200px high on wide screens and at least 160px below 996px, and grows with a longer description. Below 996px a card with an illustration is at least 200px high and keeps its text clear of the illustration (except a brand card with a Hero Spot, see Variants), and the default variant drops its built-in illustration.
- On a brand card with an illustration, the text has a soft glow in the card color, so it stays readable where it runs over light shapes of the illustration in narrow cards or long translations.
- The number and the arrow use `--site-text-accent`, which is Photon in dark mode.
- `className` sets the width in a layout of your own.

## Related components

- [Link Card Row](./link-card-row.md): a row of compact cards at the end of a page.
- [Feature Card](./feature-card.md): a numbered card with body text that does not link.
