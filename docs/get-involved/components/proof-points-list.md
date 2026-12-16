---
title: Proof Points List
description: Render numbered rows of icon, title, tagline, and text, optionally next to an intro column, using the ProofPointsList component on cardano.org.
---

import ProofPointsList from '@site/src/components/Layout/ProofPointsList';
import { FaWallet, FaCog } from 'react-icons/fa';

## ProofPointsList

A `<section>` with a `<ul>` of numbered rows separated by hairlines. Each row shows a number (01, 02, ...), an optional 30px icon, a title, an optional tagline in the accent color, and a paragraph. A row with a `to` link becomes clickable as a whole and shows an arrow on the right.

With a `title`, the component renders the whole split block of the design: an intro column on the left (eyebrow with dot, Headline 1 title, text, button) and the rows on the right. Below 996px the intro sits above the rows. Without a `title`, only the list renders and the caller provides the section heading, for example through [Title With Text](./title-with-text.md).

With a `title` and a `cta`, the button sits below the intro at its own width, on desktop and on phones. Without a `title`, the button sits below the rows and spans the full width on phones.

Two looks come from the Cardano Web 2026 design:

- `variant="default"`: "What makes Cardano different?" (number in the accent color, icon, Headline 5 title, tagline, secondary text).
- `variant="inverse"`: "Reliable for every use" on the obsidian band (purple number, Headline 3 title, light text, arrows). Place it on a `--site-surface-inverse` background.

`rowLayout="columns"` gives the two-column rows of "Why Cardano / Row" (Figma 699:3701, on /stablecoins): the number and a Headline 4 title in the accent color on the left, one or more paragraphs on the right, a rule in the primary text color above each row. On phones the number sits left of an 18px semibold title, the text goes below the title, and the rules go away.

The rows are data driven. `src/data/whatIsCardanoProofPoints.js` exports `getProofPoints()`, the single source for the seven points used on `/what-is-cardano` and in `HomeProofPointsSection`.

## When to use

- A short list of reasons, design choices, or principles that reads top to bottom.
- For steps the reader follows in order, use [Numbered Steps](./numbered-steps.md).
- For cards in a grid, use [Grid](./grid.md).

## Basic Usage

```jsx
import { translate } from '@docusaurus/Translate';
import ProofPointsList from '@site/src/components/Layout/ProofPointsList';
import { getProofPoints } from '@site/src/data/whatIsCardanoProofPoints';

<ProofPointsList
  eyebrow={translate({ id: 'myPage.different.eyebrow', message: 'Why Cardano' })}
  title={translate({ id: 'myPage.different.title', message: 'What makes Cardano different?' })}
  description={translate({ id: 'myPage.different.text', message: 'Seven design choices shape how Cardano works today.' })}
  cta={{
    label: translate({ id: 'myPage.different.cta', message: 'Read how Cardano works' }),
    to: '/how-cardano-works',
  }}
  points={getProofPoints()}
/>
```

The list on its own, below a heading of the page:

```jsx
<ProofPointsList points={getProofPoints()} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `points` | `Array<{ key, icon, title, tagline, text, to }>` | *required* | The rows. `key` must be unique. `text` is one paragraph, or an array with one entry per paragraph. `icon` (a React element), `tagline`, and `to` are optional. With `to`, the title links there, the whole row is clickable, and an arrow shows on the right. Strings are rendered as plain text. |
| `cta` | `{ label, to }` | - | Optional primary button. With `title`: below the intro at its own width. Without: centered below the list, full width on phones. |
| `title` | `string` | - | Title of the intro column. With it the block renders as two columns. |
| `eyebrow` | `string` | - | Small all-caps line with a dot above the intro title. |
| `description` | `string` | - | Text below the intro title. |
| `titleHeadingLevel` | `number` | `2` | Heading level of the intro title, 1 to 6. The look stays the same. |
| `numbered` | `boolean` | `true` | Shows the 01, 02, ... numbers. The numbers are decorative and hidden from assistive technology, the list itself is ordered by position. |
| `variant` | `"default"` \| `"inverse"` | `"default"` | `"inverse"` for the obsidian band: larger titles, light text, purple numbers. |
| `rowLayout` | `"inline"` \| `"columns"` | `"inline"` | `"columns"`: number and title on the left, text on the right (Why Cardano / Row). Icons are not shown in this layout. |
| `headingLevel` | `number` | `2`, or `3` with a `title` | Heading level of the row titles, 1 to 6. The look stays the same. |
| `className` | `string` | - | Extra class on the outer element. |

## Live Preview

<ProofPointsList
  eyebrow="Why Cardano"
  title="What makes Cardano different?"
  titleHeadingLevel={2}
  description="Seven design choices, made early and kept on purpose, shape how Cardano works today."
  cta={{ label: "Read how Cardano works", to: "/how-cardano-works" }}
  points={[
    {
      key: "staking",
      icon: <FaWallet />,
      title: "Staking without strings",
      tagline: "Liquid staking",
      text: "Delegate ada to a stake pool and it never leaves your wallet. No lock-up, no minimum and no slashing.",
    },
    {
      key: "fees",
      icon: <FaCog />,
      title: "Predictable by design",
      tagline: "Extended UTXO",
      text: "Every transaction can be checked before it's submitted, and fees follow a fixed formula set by protocol parameters, not an auction.",
    },
  ]}
/>

## Variants

`variant="inverse"` with linked rows, on the obsidian band:

<div style={{ background: 'var(--site-surface-inverse)', padding: '2rem' }}>
  <ProofPointsList
    variant="inverse"
    title="Why Cardano?"
    titleHeadingLevel={3}
    description="Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum et dolorum."
    cta={{ label: "Explore Cardano", to: "/what-is-cardano" }}
    points={[
      { key: "a", title: "Factum pro securitate", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit, eiusmod tempor incididunt et dolore magna aliqua.", to: "/what-is-cardano" },
      { key: "b", title: "Factum pro securitate", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit, eiusmod tempor incididunt et dolore magna aliqua.", to: "/what-is-cardano" },
    ]}
  />
</div>

`rowLayout="columns"` with paragraphs:

<ProofPointsList
  rowLayout="columns"
  headingLevel={3}
  points={[
    {
      key: "native",
      title: "Native tokens, not smart contracts",
      text: [
        "On other blockchains, stablecoins depend on a smart contract that isn't native to the network.",
        "On Cardano, the ledger itself handles the token.",
      ],
    },
    { key: "fees", title: "Predictable fees", text: "Fees follow a fixed formula set by protocol parameters." },
  ]}
/>

## Accessibility

- Row titles are headings through the theme `Heading`, so they take part in the page outline. Set `headingLevel` and `titleHeadingLevel` to match it.
- In a linked row the title is the only link; its hit area stretches over the row, so the row is one tab stop. The arrow and the number are `aria-hidden`.
- The icon wrapper is `aria-hidden`, the icons are decorative.
- The arrow nudge on hover uses the motion tokens and stops with reduced motion.

## Translation

- All strings are passed in already translated. The data file builds each point with literal `translate()` calls so Crowdin can extract them. Do the same when you add a point.
- Strings are rendered as is, there is no markdown parsing.

## Styling

- The 30px icon box takes an SVG or image; `currentColor` icons pick up `--site-text-accent` (purple on the inverse variant).
- Hairlines use `--site-border`, on the inverse variant 2px `--site-obsidian-2`.
- The split block keeps the design's 420 : 765 column ratio at any width.

## Related components

- [Numbered Steps](./numbered-steps.md): ordered how-to steps.
- [Title With Text](./title-with-text.md): a section heading above a list without intro column.
