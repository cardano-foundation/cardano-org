---
title: Page CTA
description: Close a page or section with a rounded call to action banner that has a heading, an optional text, one or two buttons, and a spot illustration, using the PageCTA component on cardano.org.
---

import PageCTA from '@site/src/components/Layout/PageCTA';

## PageCTA

A rounded call to action banner from the Figma "Banner / CTA" set. The heading and buttons sit on the left, a spot illustration on the right. Without a description it uses the "Statement" layout with a Headline 1 heading; with a description, the "Heading + Body" layout with a Headline 2 heading and body text. The banner renders its own section and sets its own width (1280px plus the page margins, like the other content sections), so it does not need a [Boundary Box](./boundary-box.md) or a `container` around it.

## When to use

- A prompt to take the next step, such as the quiz or submitting an app, on the normal page background.
- For a call to action inside a colored [Background Wrapper](./background-wrapper.md) band, use [CTA One Column](./cta-one-column.md) or [CTA Two Column](./cta-two-column.md).

## Basic Usage

```jsx
import PageCTA from '@site/src/components/Layout/PageCTA';
import { translate } from '@docusaurus/Translate';

<PageCTA
  title={translate({ id: 'myPage.cta.title', message: 'Think you have the basics down? Take the Cardano quiz.' })}
  href="/quiz"
  buttonText={translate({ id: 'myPage.cta.button', message: 'Start the quiz' })}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `node` | *required* | Heading of the banner. |
| `description` | `node` | - | Text below the heading. Switches to the "Heading + Body" layout. |
| `href` | `string` | *required* | Target of the main button. |
| `buttonText` | `node` | *required* | Label of the main button. |
| `secondaryButton` | `{ href, label }` | `null` | Optional outline button next to the main one. |
| `theme` | `string` | from `variant` | `"dark"` is Obsidian with a Primary button, `"brand"` is Cardano Blue with a cream button. Both keep their color in the dark theme. |
| `variant` | `string` | `"secondary"` | Older name for the theme: `"secondary"` gives `"dark"`, `"primary"` gives `"brand"`. |
| `illustration` | `string` | `"01"` | Spot illustration on the right: `"01"`, `"03"`, `"05"`, or `"none"`. `"03"` and `"05"` exist for the brand theme; the dark theme shows `"01"`. Phones show `"01"` in place of `"03"`, as the Figma mobile frames do, and keep `"05"`. |
| `headingLevel` | `number` | `2` | Heading level of the title, 1 to 6. The look stays the same. |
| `className` | `string` | - | Extra class on the section. |

## Live Preview

<PageCTA
  title="Think you have the basics down? Take the Cardano quiz."
  href="/quiz"
  buttonText="Start the quiz"
/>

## Variants

### Brand with illustration 03

<PageCTA
  theme="brand"
  illustration="03"
  title="Ready to hold your first stablecoin? Start with a wallet."
  href="/wallets"
  buttonText="Set up a wallet"
/>

### Brand, Heading + Body

<PageCTA
  theme="brand"
  title="Built something on Cardano?"
  description="Add your app to this page. The submission process is open and lightweight."
  href="/docs/get-involved/add-app"
  buttonText="Submit your app"
  secondaryButton={{ href: "/apps", label: "Browse apps" }}
/>

## Accessibility

- The title is an `<h2>` by default; set `headingLevel` to fit the page outline.
- The buttons are links with a Clarity focus outline, which shows on both banner colors.
- The illustration is decorative, with an empty `alt`.

## Translation

- Pass `title`, `description`, `buttonText`, and the secondary label already translated, as the [apps page](/apps) does.
- The component has no text of its own.

## Styling

- The illustration files have the banner color baked in (`spot-01-on-dark.webp`, `spot-01-on-brand.webp`, `spot-03-on-brand.webp`, and `spot-05-on-brand.webp` in `static/img/web2026/illustrations/`). The `03` and `05` files are exports of the stablecoins and What is Cardano banners and also carry the Figma grain, so they sit above the grain layer.
- On desktop the illustration has the banner's rounded right corners. The `01` files have the page color in their corners, and when a longer title makes the banner taller than the 353px illustration, the bottom corner would otherwise show as a light notch.
- The brand theme uses the cream button of the Figma component ("Theme=Brand sits on Cardano Blue with a cream Secondary button") in both site themes.
- On phones the illustration moves above the heading at 160px, and the buttons span the full width.
- Use `className` for spacing around the section.

## Related components

- [CTA One Column](./cta-one-column.md) and [CTA Two Column](./cta-two-column.md): calls to action inside a colored band.
- [Highlight Callout](./highlight-callout.md): an explainer without a button.
