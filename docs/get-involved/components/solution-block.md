---
title: Solution Block
description: Render an audience block with title, text, button, and "Built for" list next to a large photo with a round arrow using the SolutionBlock component on cardano.org.
---

import SolutionBlock from '@site/src/components/Layout/SolutionBlock';

## SolutionBlock

A full-width block for one audience, such as "For Users", "For Developers", or "Businesses" (Figma "Block / Solution"). The left column holds a Headline 1 title, text, a primary button, and, below a rule, a "Built for" list. The right column holds a photo that fills the block height, with a round arrow on its left edge that links to the same target as the button. Below 996px the photo moves to the top (280px high), the arrow to its lower right corner, and the button spans the full width ("Mobile / Block / Solution").

Blocks placed directly after each other share one hairline. The hairlines run across the whole viewport, past the page margins.

## When to use

- A row of audience entry points, one block per audience.
- For cards in a grid, use [Grid](./grid.md) with cards. For a text block without a photo, use [Featured Title With Text](./featured-title-with-text.md).

## Basic Usage

```jsx
import SolutionBlock from '@site/src/components/Layout/SolutionBlock';
import { translate } from '@docusaurus/Translate';

<SolutionBlock
  title={translate({ id: 'myPage.solutions.developers.title', message: 'For Developers' })}
  description={translate({ id: 'myPage.solutions.developers.text', message: 'Build applications on a platform designed for security and predictability.' })}
  buttonLabel={translate({ id: 'myPage.solutions.developers.button', message: 'Learn More' })}
  buttonLink="/developers"
  builtFor={[
    translate({ id: 'myPage.solutions.developers.builtFor1', message: 'Smart contracts' }),
    translate({ id: 'myPage.solutions.developers.builtFor2', message: 'Native tokens' }),
  ]}
  image="/img/web2026/blocks/solution-developers.jpg"
  arrowColor="purple"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | *required* | Heading text. |
| `description` | `string` \| `string[]` | - | Text, one string per paragraph. Supports `[label](url)` links and `**bold**`. |
| `buttonLabel` | `string` | - | Label of the button. The button renders when both `buttonLabel` and `buttonLink` are set. |
| `buttonLink` | `string` | - | Target of the button and of the round arrow. |
| `builtFor` | `string` \| `string[]` | - | Audiences or use cases below the rule. An array is joined with " / ". |
| `builtForLabel` | `string` | "Built for" | Label above the list. The default is translated (`solutionBlock.builtFor`). |
| `image` | `string` | *required* | Photo path, resolved with the base URL. The design photos are in `/img/web2026/blocks/`: `solution-users.jpg`, `solution-developers.jpg`, `solution-businesses.jpg`. |
| `imageAlt` | `string` | `""` | Alt text of the photo. Leave it empty when the photo is decorative. |
| `imagePosition` | `string` | `"center"` | CSS `object-position` of the photo inside its frame, for example `"30% center"`. |
| `mobileImagePosition` | `string` | `imagePosition` | CSS `object-position` of the photo below 996px, where the frame is wide and short. Set it when a portrait photo would lose a face, for example `"center 12%"`. |
| `arrowColor` | `"blue"` \| `"purple"` \| `"yellow"` | `"blue"` | Color of the round arrow. The design uses blue, purple, and yellow for three blocks in a row. |
| `mobileImage` | `"inset"` \| `"fullBleed"` | `"inset"` | Photo below 996px. `"inset"`: inside the page margins, 280px high, arrow at the lower right ("Mobile / Block / Solution"). `"fullBleed"`: across the whole viewport, 300px high, a 64px arrow 20px from the left on the photo's lower edge, and a button at its own width (the mobile home page, Figma 963:16800). |
| `headingLevel` | `number` | `2` | Heading level of the title, 1 to 6. The look stays the same. |
| `className` | `string` | - | Extra class on the `<section>`. |

## Live Preview

<div className="component-demo">

<SolutionBlock
  title="Businesses"
  description="More than solutions to global challenges, Cardano helps instill trust and integrity back into the world across critical services and infrastructure."
  buttonLabel="Learn More"
  buttonLink="/solutions"
  builtFor={["Vestigatio", "Identitas Nexa", "Doctrina", "Fides Fisci", "Instrumenta Viva", "Codicem", "Retis Proba"]}
  image="/img/web2026/blocks/solution-businesses.jpg"
  arrowColor="yellow"
  headingLevel={2}
/>

</div>

## Accessibility

- The title is a heading (`<h2>` by default).
- The round arrow repeats the button's link, so it is removed from the tab order and hidden from assistive technology. The button is the accessible link.
- The photo has an empty alt by default. Pass `imageAlt` when the photo carries information.
- The arrow nudge on hover uses the motion tokens and stops with reduced motion.

## Translation

- All strings are passed in already translated. The component translates only the default "Built for" label (`solutionBlock.builtFor`).

## Styling

- Desktop: copy and photo columns keep the design's 535 : 650 ratio, the block is at least 704px high, and the photo fills its height.
- Text uses `--site-text-primary`, the "Built for" label `--site-text-secondary`, hairlines `--site-border`, so the block follows the theme. The photo frame falls back to `--site-surface-brand` while the image loads.
- The round arrows are the Figma assets in `/img/web2026/blocks/arrow-round-*.svg`.

## Related components

- [Featured Title With Text](./featured-title-with-text.md): a title and text block without a photo.
- [Grid](./grid.md): cards in a grid.
