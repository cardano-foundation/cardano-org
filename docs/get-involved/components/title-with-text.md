---
title: Title With Text
description: Render a section title with body text, optional list, and an optional call-to-action using the TitleWithText component on cardano.org.
---

import TitleWithText from "@site/src/components/Layout/TitleWithText";

## Title With Text

`<TitleWithText>` renders a title followed by body text, and optionally a call-to-action button. It is one of the most-used building blocks for React pages.

## Basic Usage

```jsx
<TitleWithText
  title="What is Cardano?"
  description="A proof-of-stake blockchain platform for changemakers, innovators, and visionaries."
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | | The heading. Rendered as an `<h1>`, so treat it as the primary heading of its section. |
| `eyebrow` | `string` | - | Small all-caps line above the title, in the accent color (Photon yellow in dark mode). |
| `variant` | `"default"` \| `"block"` | `"default"` | `"block"` gives the compact Figma "Block / Two Column" look: Headline 3 title in the accent color, text capped at 628px, and a full-width button below 996px. |
| `tone` | `"accent"` \| `"primary"` \| `"neutral"` \| `"inverse"` | `"accent"` | Colors of the block variant. `"accent"`: accent title, primary text. `"primary"`: title and text in the primary text color. `"neutral"`: primary title, secondary text. `"inverse"`: Photon eyebrow with title and text in `--site-text-on-brand`, for a Cardano Blue band. Ignored without `variant="block"`. |
| `description` | `string` \| `array` \| `object` | | Body content (see formats below). |
| `titleType` | `"red"` \| `"green"` \| _(other)_ | black | Title color. Any other value renders the default black. |
| `headingDot` | `boolean` | `false` | Adds the decorative leading dot to the title. |
| `slightText` | `string[]` | | Extra muted lines rendered below the description. |
| `buttonLabel` | `string` | | Call-to-action label. Requires `buttonLink` to appear. |
| `buttonLink` | `string` | | Destination for the button. Requires `buttonLabel`. |
| `headingLevel` | `number` | `1` | Heading level of the title, 1 to 6. The look stays the same, so the level can follow the page outline, for example `2` below a page hero. |
| `className` | `string` | - | Extra class on the outer element. |

## Description formats

`description` accepts three shapes, and text runs through basic Markdown parsing (bold, links):

- **String** renders as a paragraph:

  ```jsx
  <TitleWithText title="Governance" description="Ada holders shape the platform." />
  ```

- **`{ list: [...] }`** renders a bullet list:

  ```jsx
  <TitleWithText
    title="Why Cardano"
    description={{ list: ["Peer-reviewed research", "Formal methods", "Sustainable"] }}
  />
  ```

- **Array** renders each entry in order (mix paragraphs and lists):

  ```jsx
  <TitleWithText
    title="Overview"
    description={["An intro paragraph.", { list: ["Point one", "Point two"] }]}
  />
  ```

## Compact block with eyebrow

`variant="block"` with an `eyebrow` follows the Figma "Block / Two Column": a section intro above cards or a list.

```jsx
<TitleWithText
  variant="block"
  eyebrow={translate({ id: 'myPage.work.eyebrow', message: '$ADA' })}
  title={translate({ id: 'myPage.work.title', message: 'How does Cardano work?' })}
  description={translate({ id: 'myPage.work.text', message: 'Three ideas explain most of what happens on Cardano.' })}
  buttonLabel={translate({ id: 'myPage.work.button', message: 'Learn More' })}
  buttonLink="/how-cardano-works"
  headingLevel={2}
/>
```

<TitleWithText
  variant="block"
  eyebrow="$ADA"
  title="How does Cardano work?"
  description="Three ideas explain most of what happens on Cardano: how the network agrees on the next block, how it keeps track of who owns what, and how tokens and programs fit in."
  buttonLabel="Learn More"
  buttonLink="/"
  headingLevel={2}
/>

In dark mode the title switches to the primary text color and the text to the secondary text color, as in the design. The block variant sets its own text colors, so its paragraphs do not get the global `black-text` class.

A title with no text below it keeps no bottom margin.

### Tones

`tone="primary"` sets the title in the primary text color and keeps the text in the primary color, as on /what-is-cardano. In the Dark theme the text is secondary, as in the other block tones.

`tone="neutral"` keeps the title in the primary text color and sets the text in the secondary color, in both themes (as on /stablecoins):

<TitleWithText
  variant="block"
  tone="neutral"
  eyebrow="$ADA"
  title="What is ada?"
  description="Ada is the currency of the Cardano network, named after Ada Lovelace."
  headingLevel={3}
/>

`tone="inverse"` is for the Cardano Blue band, which keeps its color in both themes: a Photon eyebrow, with title and text in the on-brand color.

<div style={{ background: 'var(--site-surface-brand)', padding: '2rem' }}>
  <TitleWithText
    variant="block"
    tone="inverse"
    eyebrow="Use cases"
    title="What is Cardano used for?"
    headingLevel={3}
  />
</div>

## With a call-to-action

```jsx
<TitleWithText
  title="Get started"
  description="Set up a wallet and receive your first ada."
  buttonLabel="Get a wallet"
  buttonLink="/what-is-a-wallet"
/>
```
