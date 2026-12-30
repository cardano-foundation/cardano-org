---
title: Featured Title With Text
description: Render a large title on the left with lead, text, a highlighted line, and a button on the right using the FeaturedTitleWithText component on cardano.org.
---

import FeaturedTitleWithText from '@site/src/components/Layout/FeaturedTitleWithText';

## FeaturedTitleWithText

The intro block of the Cardano Web 2026 design (Figma "Block / Intro"). The left column holds a large title (an `<h1>` by default, see `headingLevel`). The right column holds an optional lead paragraph, one or more text paragraphs, an optional highlighted line, and an optional primary button. Below 996px the columns stack and the button spans the full width ("Mobile / Block / Intro").

Lead, text paragraphs, and the highlighted line go through `parseMarkdownLikeText`, so `[label](url)` links and `**bold**` markers render as links and bold text.

## When to use

- To open a page section with a statement title and a short explanation, such as "What is Cardano?" or a worked example.
- For a title above its text in one column, use [Title With Text](./title-with-text.md).
- For a worked formula below the text, add a [Worked Example](./worked-example.md) after this block.

## Basic Usage

```jsx
import FeaturedTitleWithText from '@site/src/components/Layout/FeaturedTitleWithText';
import { translate } from '@docusaurus/Translate';

<FeaturedTitleWithText
  headingLevel={2}
  title={translate({ id: 'ouroboros.whatIs.title', message: 'What Is Ouroboros?' })}
  description={[
    translate({ id: 'ouroboros.whatIs.description2', message: 'At the heart of Ouroboros is the concept of infinity. Global networks must be able to grow sustainably and ethically: to provide greater opportunities to the world while also preserving it. This becomes possible with Ouroboros.' }),
    translate({ id: 'ouroboros.whatIs.description3', message: 'Ouroboros facilitates the creation and fruition of distributed, permissionless networks capable of sustainably supporting new markets.' }),
  ]}
  quote={translate({ id: 'ouroboros.whatIs.quote', message: 'Ouroboros exists to define the parameters of the new world: a protocol more secure, scalable, and energy-efficient than anything that has come before.' })}
  buttonLabel={translate({ id: 'ouroboros.whatIs.buttonLabel', message: 'Explore the research' })}
  buttonLink="/research#byron"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | *required* | The large title in the left column. |
| `description` | `string` \| `string[]` | - | One paragraph, or one paragraph per array entry, in the right column. |
| `lead` | `string` | - | Larger lead paragraph (Headline 5) above the description. |
| `quote` | `string` \| `node[]` | - | Highlighted line (Headline 5) below the description. Renders as a paragraph, not a heading. An array of strings and elements is allowed, for example with a `<br />`. |
| `buttonLabel` | `string` | - | Label of the primary button. The button only renders when both `buttonLabel` and `buttonLink` are set. |
| `buttonLink` | `string` | - | Target of the button. |
| `titleSize` | `"intro"` \| `"h1"` | `"intro"` | `"intro"` for the 72px Block / Intro title, `"h1"` for the 56px Headline 1 title of Block / Worked Example. Below 996px both use Headline 1. |
| `headingDot` | `boolean` | - | Adds the `headingDot` class to the title. The 2026 design does not use it. |
| `headingLevel` | `number` | `1` | Heading level of the title, 1 to 6. The look stays the same, so the level can follow the page outline, for example `2` below a page hero. |
| `className` | `string` | - | Extra class on the outer element. |

## Live Preview

<FeaturedTitleWithText
  headingLevel={2}
  title="What is Cardano?"
  lead="Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip."
  description={[
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur sint occaecat.",
    "Ouroboros is the first provably secure proof-of-stake protocol, based on [peer-reviewed research](/research).",
  ]}
  buttonLabel="Learn More"
  buttonLink="/research"
/>

## Accessibility

- The title is the only heading. Lead and highlighted line are paragraphs.
- The button is a Docusaurus `Link` with the Infima `button button--primary` classes.

## Translation

- All strings are passed in already translated. Markdown-style links inside a translated message survive translation, so keep the link syntax in the `message`.

## Styling

- Desktop: a 72px light title (between Headline 1 and Display, no token) in a column of 420 parts, 40px gap, and a column of 650 parts. The ratio holds at any container width. Between 997 and 1059px the 72px title scales down with the viewport (`min(4.5rem, 6.8vw)`), so a word like "calculated" still fits its column. `titleSize="h1"` sets the title in `--site-fs-h1` (56px) instead.
- Below 996px the title uses `--site-fs-h1`, the lead turns 18px semibold, and the button spans the full width.
- Colors come from `--site-text-primary`, so the block follows the theme.

## Related components

- [Title With Text](./title-with-text.md): title and text in one column, with the compact `variant="block"` look.
- [Worked Example](./worked-example.md): formula terms in a row, placed below this block.
