---
title: Numbered Steps
description: Show ordered how-to steps as a vertical list or a horizontal timeline using the NumberedSteps component on cardano.org.
---

import NumberedSteps from '@site/src/components/Layout/NumberedSteps';

## NumberedSteps

An ordered list of how-to steps, built from the Figma "Step / Numbered". Each step has a number, a Headline 5 title, and text in the secondary color. Two layouts:

- `layout="inline"`: the number in the accent color sits left of the copy, steps stack vertically.
- `layout="stacked"`: a round brand-blue badge with a connector line sits above the copy, steps run side by side as a timeline and wrap to fewer columns on narrow screens. Titles are semibold, and the last step has no connector.

Set `mobileLayout` to switch the layout below 996px. Render the list once; do not render one copy per screen size.

## When to use

- Steps a reader follows in order, such as setting up a wallet and getting a first token.
- For reasons or principles without an order, use [Proof Points List](./proof-points-list.md).

## Basic Usage

```jsx
import NumberedSteps from '@site/src/components/Layout/NumberedSteps';
import { translate } from '@docusaurus/Translate';

<NumberedSteps
  steps={[
    {
      title: translate({ id: 'myPage.steps.wallet.title', message: 'Set up a Cardano wallet' }),
      text: translate({ id: 'myPage.steps.wallet.text', message: 'You need a non-custodial wallet to hold and manage your stablecoins.' }),
    },
    {
      title: translate({ id: 'myPage.steps.ada.title', message: 'Get some ada' }),
      text: translate({ id: 'myPage.steps.ada.text', message: 'Buy ada on an exchange and send it to your wallet.' }),
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `steps` | `Array<{ title, text }>` | *required* | Steps in order. A string `text` supports `[label](url)` links and `**bold**`; a React node is rendered as is. |
| `layout` | `"inline"` \| `"stacked"` | `"inline"` | `"inline"` for a vertical list with the number left of each step, `"stacked"` for a timeline with a badge and connector above each step. |
| `mobileLayout` | `"inline"` \| `"stacked"` | `layout` | Layout below 996px, so one list serves both screen sizes. For example `layout="stacked" mobileLayout="inline"` shows the timeline on desktop and the inline list on phones. |
| `start` | `number` | `1` | Number of the first step, for a list that continues an earlier one. |
| `headingLevel` | `number` | `3` | Heading level of each step title, 1 to 6. The look stays the same. |
| `minItemWidth` | `string` | `"240px"` | Stacked layout only: minimum width of a step column. Lower it, for example to `"200px"`, so four steps stay in one row at narrower widths instead of wrapping to three plus one. |
| `className` | `string` | - | Extra class on the `<ol>`. |

## Live Preview

<div className="component-demo">

<NumberedSteps
  headingLevel={3}
  steps={[
    { title: "Set up a Cardano wallet", text: "You'll need a non-custodial wallet to hold and manage your stablecoins. Popular options: Eternl, Lace, Vespr." },
    { title: "Get some ada", text: "Buy ada on an [exchange](/where-to-get-ada) and send it to your wallet." },
  ]}
/>

</div>

## Variants

`layout="stacked"`:

<NumberedSteps
  layout="stacked"
  headingLevel={3}
  steps={[
    { title: "Set up a Cardano wallet", text: "You'll need a non-custodial wallet to hold and manage your stablecoins." },
    { title: "Get some ada", text: "Buy ada on an exchange and send it to your wallet." },
    { title: "Swap for a stablecoin", text: "Use a decentralized exchange to swap ada for the stablecoin you need." },
  ]}
/>

## Accessibility

- The steps are an `<ol>` with `start`, so screen readers announce the position. The visible number is `aria-hidden` to avoid reading it twice.
- Step titles are headings (`<h3>` by default). Set `headingLevel` to fit the page outline.

## Translation

- Titles and texts are passed in already translated.

## Styling

- Numbers use Body Base Bold in `--site-text-accent` (inline) or `--site-text-on-brand` on `--site-surface-brand` (stacked badge). Titles use the Headline 5 size, text Body Base in `--site-text-secondary`. The connector uses `--site-border`.
- Below 996px the titles switch to 18px semibold, as in "Mobile / Step / Numbered".
- The stacked layout is a [Grid](./grid.md) rendered as an `<ol>`, with columns of at least `minItemWidth` (240px by default). Pick a value at which all steps fit in one row in the narrowest desktop container, so the timeline does not wrap with a step left alone on a second row.

## Related components

- [Proof Points List](./proof-points-list.md): numbered reasons with icons, without an order to follow.
