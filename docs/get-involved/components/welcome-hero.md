---
title: Welcome Hero
description: The homepage hero of cardano.org with a centered display title, description, and Get Started button over soft circle artwork.
---

## WelcomeHero

The hero at the top of the homepage, from the Figma "Hero / Home" set. It shows a large centered title, a description, and an accent "Get Started" button with an arrow, over the Hero Shape circles, a blurred accent circle, and a light grain. The Hero Shape turns slowly, one full turn every 40 seconds, and the hero ends in a curved edge where the page surface rises into it. The colors follow the page surface, so the hero is cream in the light theme and Obsidian in the dark theme. On phones the artwork sits at the bottom. Each title line starts on a new line. When a line wraps, its last two words stay together if they are short (12 characters or fewer, such as "for trust."), so a narrow screen does not leave one word alone on a line, and the wrapped lines are balanced.

## When to use

- On the homepage only. Every other page uses [Site Hero](./site-hero.md).

## Basic Usage

```jsx
import WelcomeHero from '@site/src/components/Layout/WelcomeHero';
import { translate } from '@docusaurus/Translate';

<WelcomeHero
  title={[
    translate({ id: 'home.hero.title', message: 'Made for trust.' }),
    translate({ id: 'home.hero.title2', message: 'Built to last.' }),
  ]}
  description={translate({ id: 'home.hero.description', message: 'Cardano is a public blockchain bringing assurance to critical operations.' })}
  showWhatIsCardano={false}
>
  {/* Optional content below the buttons */}
</WelcomeHero>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` \| `string[]` | *required* | The page `<h1>`. An array puts each entry on its own line. |
| `description` | `node` | - | Text below the title. |
| `showWhatIsCardano` | `boolean` | `true` | Shows a "What is Cardano?" outline button before "Get Started". The homepage turns it off because it links to that page further down. |
| `children` | `node` | - | Content rendered below the buttons, such as the intent chips on the homepage. |
| `onGetStartedClick` | `function` | - | Called with the click event when "Get Started" is clicked. Call `event.preventDefault()` to stay on the page, for example to open the homepage Get Started menu. Without it the button links to `/get-started`. |

## Live Preview

The hero spans the full page width, so there is no live preview here. See it on the [homepage](/).

## Accessibility

- The title is the page's `<h1>`.
- The buttons are links with the global button styles and focus ring.
- The artwork is decorative and hidden from screen readers. Its slow turn stops when the visitor asks for reduced motion.
- With `onGetStartedClick`, the button announces that it opens a dialog (`aria-haspopup`) and still links to `/get-started` when JavaScript is off.

## Translation

- The consumer passes `title` and `description` already translated.
- The button labels are translated inside the component, with the IDs `home.hero.ctaGetStarted` and `home.hero.ctaWhatIsCardano`.

## Styling

- The background is `--site-surface-page` and the text `--site-text-primary`, so both themes work without extra CSS.
- The Hero Shape artwork is one SVG for both themes (`home-shape.svg` in `static/img/web2026/hero/`), exported from Figma at its 50% opacity, so the page color shows through it.
- Content in `children` sits on the page surface, so it needs colors that work on cream and on Obsidian.

## Related components

- [Site Hero](./site-hero.md): the hero for every other page.
- [Buttons](./buttons.md): the accent and outline buttons used here.
