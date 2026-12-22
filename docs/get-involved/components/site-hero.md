---
title: Site Hero
description: Open a sub-page with a breadcrumb, a display title, lead text, an optional "In short" summary, and artwork, using the SiteHero component on cardano.org.
---

import SiteHero from "@site/src/components/Layout/SiteHero";

## SiteHero

The hero at the top of every page except the homepage, from the Figma "Hero / Sub Page" set. It shows an optional breadcrumb, the page title in the Display Hero style, a lead text, and an optional "In short" summary below a short Photon rule. The artwork from the Figma "Hero / Art" set fills the right side. On phones the text comes first and the artwork moves into a band below it.

## When to use

- At the top of every page except the homepage. The homepage uses [Welcome Hero](./welcome-hero.md).
- Documentation and blog layouts render it for you, with `headingLevel={0}` when the page has its own title.

## Basic Usage

```jsx
import SiteHero from '@site/src/components/Layout/SiteHero';
import { translate } from '@docusaurus/Translate';

<SiteHero
  breadcrumb={[
    { label: translate({ id: 'myPage.hero.crumb.learn', message: 'Learn' }), to: '/learn' },
    { label: translate({ id: 'myPage.hero.crumb.page', message: 'What is Cardano?' }) },
  ]}
  title={translate({ id: 'myPage.hero.title', message: 'What is Cardano?' })}
  description={translate({ id: 'myPage.hero.description', message: 'A proof-of-stake blockchain built on peer-reviewed research.' })}
  inShort={translate({ id: 'myPage.hero.inShort', message: 'Cardano is a public, proof-of-stake blockchain.' })}
  art="A"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `node` | *required* | The hero heading. |
| `description` | `node` | - | Lead text below the title. |
| `breadcrumb` | `{ label, to? }[]` \| `node` | - | Trail above the title. An array renders the items separated by slashes; items with `to` are links, and the last item is the current page. A node renders as is. |
| `inShort` | `node` | - | One-sentence summary below a short rule, after the "IN SHORT:" label. |
| `inShortLabel` | `node` | `"IN SHORT:"` | Replaces the translated label before `inShort`. |
| `art` | `string` | from `bannerType`, else `"A"` | Artwork from the Figma "Hero / Art" set: `"A"` to `"H"`, or `"none"` for a plain hero. |
| `size` | `string` | `"large"` with `inShort`, else `"compact"` | `"large"` is 864px tall, `"compact"` 480px. On phones the hero follows its content. |
| `titleSize` | `string` | `"display"` | `"display"` (Display Hero, 110px) or `"h1"` (Headline 1) for a long, tagline-like title whose words do not fit the text column at Display size, as on /stake-pool-operation. |
| `theme` | `string` | `"auto"` | `"brand"` (Cardano Blue) or `"dark"` (Obsidian). `"auto"` uses brand in the light theme and dark in the dark theme. |
| `bannerType` | `string` | - | Banner name from the previous design. Picks a matching artwork when `art` is not set (see below). `"ouroboros"` also renders the Ouroboros wordmark as the title. |
| `children` | `node` | - | Content below the text, such as the search field on the glossary. |
| `headingLevel` | `number` | `1` | `1` renders the title as the page's `<h1>`. `0` renders it without heading semantics, for a hero above the real page title, such as on blog posts. |
| `className` | `string` | - | Extra class on the hero element. |

## Live Preview

<SiteHero
  breadcrumb={[{ label: "Learn", to: "/learn" }, { label: "What is Cardano?" }]}
  title="What is Cardano?"
  description="A proof-of-stake blockchain built on peer-reviewed research, run by stake pools around the world and governed by the people who hold ada."
  inShort="Cardano is a public, proof-of-stake blockchain. Anyone can use it to send ada, create tokens, run applications and vote on how the network itself evolves."
  art="A"
  headingLevel={0}
/>

## Variants

### Compact, dark theme

```jsx
<SiteHero title="What is Cardano?" description="..." art="A" theme="dark" />
```

<SiteHero
  breadcrumb={[{ label: "Learn", to: "/learn" }, { label: "What is Cardano?" }]}
  title="What is Cardano?"
  description="A proof-of-stake blockchain built on peer-reviewed research, run by stake pools around the world and governed by the people who hold ada."
  art="A"
  theme="dark"
  headingLevel={0}
/>

### Artwork

Each artwork has a brand and a dark file in `static/img/web2026/hero/` (`art-a-brand.webp` to `art-h-dark.webp`), so only the file for the active theme loads.

<SiteHero title="Art B" art="B" headingLevel={0} />

<SiteHero title="Art G" art="G" headingLevel={0} />

### Banner types from the previous design

Pages that still pass a `bannerType` get a matching artwork, so they keep a varied look without changes:

| `bannerType` | Artwork |
|---|---|
| `starburst` | A |
| `fluidBlue`, `waves` | B |
| `fluidRed`, `zoomBlueRed` | C |
| `braidBlue`, `braidRedBlue` | D |
| `braidBlack`, `docs`, `ouroboros` | E |
| `dots`, `zoom`, `zoomRedWhite`, `zoomRedWhiteDark` | F |
| `ada` | G |
| `overlap` | H |

The `ouroboros` banner replaces the title text with the Ouroboros wordmark (`Layout/OuroborosLogo`, an inline SVG in the current text color). The `title` stays the accessible name of the heading, so always pass it. The logo is an internal part of SiteHero and is not meant to be used on its own.

## Accessibility

- The hero is a `<header>`. The title is the page's `<h1>`, or a `<div>` with `headingLevel={0}`.
- The breadcrumb is a `<nav>` labeled "Breadcrumb" with an ordered list; the last item carries `aria-current="page"`. Its links show a focus outline in the text color.
- The artwork is a CSS background on an element with `aria-hidden="true"`.

## Translation

- The consumer passes `title`, `description`, `breadcrumb` labels, and `inShort` already translated.
- The component translates the "IN SHORT:" label (`siteHero.inShort.label`) and the breadcrumb label (`siteHero.breadcrumb.ariaLabel`).

## Styling

- Text uses the "on brand" tokens on both backgrounds, so it stays light in both themes.
- The text column is 648px wide on wide screens. The artwork keeps its 1440px Figma size and lines up with the text column, so below 1440px its right side is cropped and the shapes keep their Figma distance from the text.
- Title words of 14 letters or more hyphenate by the page language, except in English, and a word that still does not fit breaks, so the title never runs past its column. Translated titles are balanced, so a short last word does not stand alone. Below 996px the large hero's title scales down with the screen under 374px. Japanese titles use a smaller Display size (80px on wide screens), so a phrase such as "ステーブルコイン" stays whole, and Vietnamese titles use 88px. A title with a word of 12 letters or more (13 in English, which keeps 96px), such as the German "Gebühren und Transaktionsmodell von Cardano", is set at 88px on wide screens and at 13vw on phones, so short words such as "und" are not left alone on a line.
- With `children`, the hero stops clipping its content and sits above the page, so dropdowns in the slot can extend below it. The artwork keeps its own clip.
- Use `className` for page-specific adjustments.

## Related components

- [Welcome Hero](./welcome-hero.md): the homepage hero.
