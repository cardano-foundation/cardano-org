---
sidebar_label: Design Tokens
sidebar_position: 13
title: Design Tokens
description: The shared color, type, spacing, layout, shadow, and motion variables to use when styling cardano.org, instead of hardcoded values.
---

Design tokens are the shared styling vocabulary for cardano.org. When you write CSS, reach for a token instead of a raw value. This keeps color, type, spacing, and motion consistent across pages built by different contributors, and it means a change to the palette or a scale happens in one place.

All tokens are CSS custom properties defined in [`src/css/custom.css`](https://github.com/cardano-foundation/cardano-org/blob/staging/src/css/custom.css). They are global, so any `*.module.css` file can use them without an import.

:::tip Enforced in CI
`yarn test:css` fails the build if a `--site-*` or other project variable is used without being defined. Do not invent new hardcoded hex colors or one-off spacing values; use or extend the tokens below.
:::

## Where the tokens come from

The tokens are designed in the Cardano.org Design System file in Figma, as two variable collections:

- **Cardano.org Tokens** holds color, type family and weight, spacing, radius, layout, effects, and motion. It has a **Light** and a **Dark** mode. On the site, Light values are set on `:root` and Dark values on `html[data-theme="dark"]`, so they switch with the theme toggle in the navbar.
- **Viewport** holds what changes with screen width: type sizes, line heights, tracking, and the page margin. It has a **Desktop** and a **Mobile** mode. On the site, Desktop values are the default and Mobile values apply at `996px` and below. The page margin is fluid instead.

Each Figma variable's description starts with the CSS variable it writes to. When one token drives several CSS variables, the description lists them all, for example `semantic/surface/card` sets `--site-surface-card`, `--ifm-background-surface-color`, and `--ifm-card-background-color`. Figma folder names never reach the code.

### Two namespaces

- **`--ifm-*`** are Infima (Docusaurus) variables. The brand blue ramp and the neutral grey ramp live here, because the framework's own components (navbar, buttons, admonitions, search) read them. Several semantic tokens write to Infima variables too, so the framework follows the same palette.
- **`--site-*`** are this project's own tokens for everything else.

### Three layers

1. **Base** is the raw palette: fixed brand colors and the two ramps.
2. **Semantic** says what a color is for: a surface, the text on it, a border, a status. Every semantic token has a Light and a Dark value.
3. **Product** and **component** tokens are for one meaning or one component only.

Design with semantic tokens first. Use base tokens only when a value must stay the same in both themes, such as artwork and illustrations.

## Which token to use

| Use | Token |
|-----|-------|
| Page background | `--site-surface-page` |
| White cards (Get started, use-case cards) | `--site-surface-card` |
| Raised panels on the page | `--site-surface-raised` |
| Dark bands, dark cards, footer | `--site-surface-inverse` |
| Blue bands and heroes | `--site-surface-brand` |
| Headings and body text on the page | `--site-text-primary` |
| Supporting text on the page | `--site-text-secondary` |
| Text on dark bands | `--site-text-on-inverse` |
| Supporting text on dark bands | `--site-text-on-inverse-secondary` |
| Text on blue bands | `--site-text-on-brand` |
| Accent text: numbers and highlights | `--site-text-accent` |
| Hairlines and card outlines on the page | `--site-border` |
| Hairlines on dark and blue bands | `--site-border-on-inverse` |

Pick the text token that matches the surface it sits on. `--site-text-primary` on `--site-surface-inverse` is unreadable in light mode, while `--site-text-on-inverse` stays readable in both themes.

## Color

### Brand

From the brand guidelines. These are base tokens: fixed in both themes.

| Token | Value | Name |
|-------|-------|------|
| `--site-obsidian` | `#000629` | Obsidian |
| `--site-clarity` | `#fffaf3` | Clarity |
| `--site-cardano-blue` | `#0033ad` | Cardano Blue, same in both themes |
| `--site-photon` | `#ffb122` | Photon |
| `--site-purple` | `#968cc3` | Purple |
| `--site-white` | `#ffffff` | White, also sets `--ifm-color-white` |
| `--site-black` | `#000000` | Black |

### Secondary

Secondary brand colors, fixed in both themes.

| Token | Value | Name |
|-------|-------|------|
| `--site-deep-blue` | `#06187d` | Deep Blue, Pantone 2575 C |
| `--site-neutral-grey` | `#aca6a6` | Neutral Grey, Pantone Cool Gray 4 |
| `--site-slate` | `#5f6b85` | Slate, Pantone 7545 C |
| `--site-teal` | `#2fb7a8` | Teal, Pantone 3262 C |
| `--site-pedal` | `#c7c2e6` | Pedal, Pantone 7443 C |
| `--site-obsidian-2` | `#0e1a40` | Obsidian 2, the lifted dark used for cards and raised panels in dark mode |

### Site

Colors the site needs that the brand guidelines don't list.

| Token | Value | Use |
|-------|-------|-----|
| `--site-muted-on-dark` | `#a6b2ce` | Body text on Obsidian bands |
| `--site-tint-card` | `#e9ebf8` | "In plain terms" card |

### Primary scale

The brand blue and its ramp live on Infima's primary variables: darker variants for hover and active states, lighter variants for soft fills. The whole ramp lightens in dark mode, so components do not need to handle it. Use `--site-cardano-blue` when the blue must not change.

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--ifm-color-primary` | `#0033ad` | `#6684ce` | Brand blue, default |
| `--ifm-color-primary-dark` | `#002a8e` | `#3d63bf` | Hover on filled buttons and links |
| `--ifm-color-primary-darker` | `#00257d` | `#3657a8` | Active, pressed |
| `--ifm-color-primary-darkest` | `#001f68` | `#2d488c` | Strongest accent |
| `--ifm-color-primary-light` | `#0038be` | `#7d97d5` | Lighter accent |
| `--ifm-color-primary-lighter` | `#003bc7` | `#89a0d9` | Lighter accent |
| `--ifm-color-primary-lightest` | `#0042e1` | `#acbce4` | Lightest accent |

For `rgba()` use the RGB triple: `rgba(var(--ifm-color-primary-rgb), 0.5)`.

### Neutral

The grey ramp lives on Infima's emphasis scale. It is warm in light mode and mirrors in dark mode, where the low end runs from Obsidian. Prefer the semantic tokens above; use the ramp for the steps in between, such as a hover fill or a disabled control.

| Token | Light | Dark |
|-------|-------|------|
| `--ifm-color-emphasis-100` | `#f7f3ed` | `#000629` (Obsidian) |
| `--ifm-color-emphasis-200` | `#ebe7e3` | `#212643` |
| `--ifm-color-emphasis-300` | `#d9d5d5` | `#40435c` |
| `--ifm-color-emphasis-400` | `#b3b1b6` | `#66687a` |
| `--ifm-color-emphasis-500` | `#8c8c98` | `#8c8c98` |
| `--ifm-color-emphasis-600` | `#66687a` | `#b3b1b6` |
| `--ifm-color-emphasis-700` | `#40435c` | `#d9d5d5` |
| `--ifm-color-emphasis-800` | `#212643` | `#ebe7e3` |
| `--ifm-color-emphasis-900` | `#000629` (Obsidian) | `#f7f3ed` |

`--ifm-color-content`, the body text color Infima reads, follows `--site-text-primary`.

### Surface

| Token | Light | Dark | Also sets |
|-------|-------|------|-----------|
| `--site-surface-page` | Clarity | Obsidian | `--ifm-color-emphasis-0`, the `html` background, the hero caret, and `--ifm-background-color` in dark mode |
| `--site-surface-raised` | Tint card | Obsidian 2 | |
| `--site-surface-card` | White | Obsidian 2 | `--ifm-background-surface-color`, `--ifm-card-background-color` |
| `--site-surface-inverse` | Obsidian | Obsidian | |
| `--site-surface-brand` | Cardano Blue | Cardano Blue | |

### Text

| Token | Light | Dark | Also sets |
|-------|-------|------|-----------|
| `--site-text-primary` | Obsidian | Clarity | `--ifm-color-emphasis-1000`, `--ifm-color-content` |
| `--site-text-secondary` | Slate | Muted on dark | `--ifm-color-secondary-darkest` |
| `--site-text-on-inverse` | Clarity | Clarity | |
| `--site-text-on-inverse-secondary` | Muted on dark | Muted on dark | |
| `--site-text-on-brand` | Clarity | Clarity | |
| `--site-text-accent` | `--ifm-color-primary` | Photon | |

### Border

| Token | Light | Dark |
|-------|-------|------|
| `--site-border` | `--ifm-color-emphasis-300` | Clarity at 20% |
| `--site-border-on-inverse` | Clarity at 20% | Clarity at 20% |

### Status

One canonical value each. `--site-warning` and `--site-danger` also set Infima's `--ifm-color-warning` and `--ifm-color-danger`.

| Token | Light | Dark | Meaning |
|-------|-------|------|---------|
| `--site-success` | `#2da06a` | `#46b883` | Success, positive |
| `--site-warning` | `#d97706` | `#e0932a` | Warning, caution |
| `--site-danger` | `#dc3545` | `#e5686d` | Error, destructive |
| `--site-info` | brand blue | brand blue | Informational |

### Tint

Translucent primary, for soft fills and hover backgrounds (prefer these over a hardcoded `rgba(0,51,173,…)`):

- `--site-tint-weak`: `rgba(var(--ifm-color-primary-rgb), 0.06)`
- `--site-tint-strong`: `rgba(var(--ifm-color-primary-rgb), 0.12)`

### Activity

The site's activity green, for on-chain activity figures and the live dots on app cards. It keeps a 5.3:1 contrast ratio on its own 12% tint.

| Token | Light | Dark |
|-------|-------|------|
| `--site-activity` | `#1b6e4e` | `#4cc38a` |
| `--site-activity-rgb` | `27, 110, 78` | `76, 195, 138` |

## Product colors

Colors with a fixed meaning on the site. Keep them to that meaning, and don't use them as decoration.

### Quiz result tiers

Badge colors for the bronze, silver, and gold results on the [quiz hub](/quiz). `--site-tier-ink` is deliberately not inverted: the tier fills stay light in both themes, so the text and icon color on top of them stays the same dark value in light and dark mode.

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--site-tier-gold` | Photon | Photon | Gold tier badge fill, perfect score |
| `--site-tier-silver` | `#8e9aab` | `#a3aebf` | Silver tier badge fill |
| `--site-tier-bronze` | `#c98b5e` | `#c98b5e` | Bronze tier badge fill |
| `--site-tier-ink` | `#1b2333` | `#1b2333` | Text and icon color on top of the tier fills, fixed across themes on purpose |

### Governance roles

One accent per group that takes part in governance, so charts, diagrams, and legends tell the groups apart the same way on every page. The values are tuned so the four roles stay distinguishable under protanopia, deuteranopia, and tritanopia (they differ in lightness as well as hue), and each meets a 4.5:1 contrast ratio against its theme background, so small text can use the base token. Do not rely on color alone: pair every role and vote color with a label, icon, or pattern.

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--site-role-drep` | `#0033ad` | `#8fb1ff` | DReps |
| `--site-role-committee` | `#0077cc` | `#089667` | Constitutional Committee |
| `--site-role-pool` | `#d6336c` | `#ff8fb8` | Stake pools and their operators |
| `--site-role-funding` | `#a16207` | `#f0c040` | Treasury-funded work |

### Governance votes

Vote outcomes on the governance explainer. Yes and No differ in lightness as well as hue so they remain distinguishable with red-green color blindness. Prefer these over `--site-success` and `--site-danger` when the colors represent votes.

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--site-vote-yes` | `#075e35` | `#8ff0b8` | Yes votes and passing checks |
| `--site-vote-no` | `#d1440c` | `#e5683d` | No votes and failing checks |
| `--site-vote-abstain` | `#6b7280` | `#9aa1ad` | Abstain |

## Typography

The type family is Chivo, set on `body` and the headings in `src/css/custom.css`. It has no token yet.

### Weight

| Token | Value |
|-------|-------|
| `--site-fw-light` | `300` |
| `--site-fw-regular` | `400` |
| `--site-fw-semibold` | `600` |

### Type roles

Each role has a size token, a line-height token (a unitless ratio), and, where the tracking changes between Desktop and Mobile, a tracking token in `em`. The sizes switch to their Mobile values at `996px` and below, so a component that uses the tokens needs no media query of its own.

| Role | Size | Line height | Tracking | Desktop | Mobile |
|------|------|-------------|----------|---------|--------|
| Display Hero | `--site-fs-display` | `--site-type-display-lh` | `--site-type-display-ls` | Light 110px, 0.9, -2% | Light 56px, 0.9, -2.5% |
| Headline 1 | `--site-fs-h1` | `--site-type-h1-lh` | `--site-type-h1-ls` | Light 56px, 1, -1.5% | Light 36px, 1, -2% |
| Headline 2 | `--site-fs-h2` | `--site-type-h2-lh` | `--site-type-h2-ls` | Light 36px, 1.1, -2% | Light 28px, 1.1, -1.5% |
| Headline 3 | `--site-fs-h3` | `--site-type-h3-lh` | `--site-type-h3-ls` | Light 34px, 1.15, -2% | Light 26px, 1.15, -1.5% |
| Headline 4 | `--site-fs-h4` | `--site-type-h4-lh` | | Light 26px, 1.25, 0% | Light 18px, 1.3, 0% |
| Headline 5 and 6 | `--site-fs-h5` | `--site-type-h5-lh` | | Light 22px, 1.4, 0% | Light 22px, 1.4, 0% |
| Headline All-Caps | `--site-fs-eyebrow` | `--site-type-eyebrow-lh` | | Light 18px, 1, 4%, uppercase | Light 16px, 1.4, 4%, uppercase |
| Utility (big numbers) | `--site-fs-stat` | `--site-type-utility-lh` | `--site-type-utility-ls` | SemiBold 100px, 0.8, -4% | SemiBold 60px, 0.8, -1% |
| Body Base | `--site-fs-body` | `--site-type-body-lh` | | Light 18px, 1.65, 0% | Light 16px, 1.6, 0% |
| Body Base Bold | `--site-fs-body` | `--site-type-body-bold-lh` | | SemiBold 18px, 1.65, 2% | SemiBold 16px, 1.6, 2% |
| Body Small | `--site-fs-small` | `--site-type-small-lh` | | Light 14px, 1.65, 1.5% | Light 14px, 1.6, 1.5% |
| Body Small Bold | `--site-fs-small` | `--site-type-small-bold-lh` | | SemiBold 14px, 1.65, 1.5% | SemiBold 14px, 1.6, 1.5% |
| Body XS (legal) | `--site-fs-xs` | `--site-type-xs-lh` | | Regular 12px, 1.4, 2% | Regular 12px, 1.4, 2% |

Roles without a tracking token keep the same tracking on Desktop and Mobile; write it in `em` from the table, for example `letter-spacing: 0.04em` for Headline All-Caps.

```css
.title {
  font-size: var(--site-fs-h2);
  font-weight: var(--site-fw-light);
  line-height: var(--site-type-h2-lh);
  letter-spacing: var(--site-type-h2-ls);
}
```

### Headings

The heading styles in `src/css/custom.css` use these tokens on every page, so a plain heading already has the right look. The docs are the exception: they are long and dense, so their text keeps smaller, bold headings. A live preview of a component in the docs is wrapped in `<div className="component-demo">`, which gives it the site headings.

| Element | Text style |
|---------|------------|
| Page hero title (`.hero__title`) | Display Hero |
| `h1` | Headline 1 |
| `h2` | Headline 2 |
| `h3` | Headline 3 |
| `h4` | Headline 4 |
| `h5`, `h6` | Headline 5 and 6 |

All headings are Chivo Light, except in docs text. Infima's `--ifm-h1-font-size` to `--ifm-h6-font-size` keep Infima's own sizes and only docs headings use them, so use the `--site-fs-*` tokens in components. The `heading-look-hN` classes from `src/utils/heading.js` use the same styles, so a component that changes its heading level keeps its look. Don't restyle the global headings in a page's CSS; if a component needs a different look, use the tokens for another role.

## Spacing

A scale from 4px to 96px. Use it for every padding, margin, and gap.

| Token | Value |
|-------|-------|
| `--site-space-3xs` | `0.25rem` (4px) |
| `--site-space-2xs` | `0.5rem` (8px) |
| `--site-space-xs` | `0.75rem` (12px) |
| `--site-space-sm` | `1rem` (16px) |
| `--site-space-md` | `1.5rem` (24px) |
| `--site-space-lg` | `2rem` (32px) |
| `--site-space-xl` | `3rem` (48px) |
| `--site-space-2xl` | `4rem` (64px) |
| `--site-space-3xl` | `6rem` (96px) |

For vertical rhythm between sections, the [Spacer Box](./components/spacer-box.md) component wraps `sm` / `lg` / `3xl`.

## Corner radius

| Token | Value | Use |
|-------|-------|-----|
| `--site-radius-sm` | `6px` | Small controls |
| `--site-radius-md` | `8px` | Default card |
| `--site-radius-lg` | `12px` | Large cards |
| `--site-radius-xl` | `16px` | Feature panels |
| `--site-radius-pill` | `999px` | Pills, chips |

Circular elements use `border-radius: 50%` directly.

## Layout

| Token | Value | Use |
|-------|-------|-----|
| `--site-content-max` | `1280px` | Maximum width of page content |
| `--site-measure` | `672px` | Readable line length for body text |
| `--site-section-space-sm` | `2rem` (32px) | Small gap between sections |
| `--site-section-space-md` | `5rem` (80px) | Default gap between sections |
| `--site-section-space-lg` | `7.5rem` (120px) | Large gap between sections |
| `--site-page-margin` | `clamp(1.25rem, 5.5vw, 5rem)` | Side margin of the page: 20px on a phone, growing to 80px on Desktop |

## Elevation

Four shadow steps, each with a stronger dark-mode value already defined:

| Token | Use |
|-------|-----|
| `--site-shadow-xs` | Subtle lift |
| `--site-shadow-sm` | Resting card |
| `--site-shadow-md` | Raised card |
| `--site-shadow-lg` | Hover, floating |

## Motion

| Token | Value | Use |
|-------|-------|-----|
| `--site-duration-fast` | `150ms` | Small state changes |
| `--site-duration-base` | `200ms` | Default |
| `--site-duration-slow` | `300ms` | Larger transitions |
| `--site-ease` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard easing |
| `--site-lift-xs` | `-1px` | Small lift for buttons and pills |
| `--site-lift` | `-2px` | Canonical hover lift for cards (`transform: translateY(var(--site-lift))`) |
| `--site-lift-md` | `-3px` | Medium lift |
| `--site-lift-lg` | `-4px` | Large lift for big cards |
| `--site-nudge` | `3px` | Sideways hover nudge for arrows (`transform: translateX(var(--site-nudge))`) |

A typical hover transition:

```css
.card {
  transition: transform var(--site-duration-base) var(--site-ease),
    box-shadow var(--site-duration-base) var(--site-ease);
}
.card:hover {
  transform: translateY(var(--site-lift));
  box-shadow: var(--site-shadow-lg);
}
```

With reduced motion turned on, the duration tokens are `0ms`, and the four lift tokens and `--site-nudge` are `0px`, set once in `src/css/custom.css`. `--site-ease` is not changed.

- **No block needed:** every transition that moves something uses the duration tokens, and hover movement uses a lift token or `--site-nudge`. A scale on a small indicator, such as a dot, a marker, or a slider thumb, marks hover, focus, or the active item and may stay, because its transition already stops. A color, background, border, or shadow fade may also keep a fixed duration, because nothing moves.
- **Block still needed:** a keyframe animation, a scale or rotate on a whole card, logo, or button, a transition with a fixed duration on something that moves, or motion driven from JavaScript. Wrap it in `@media (prefers-reduced-motion: reduce)` and disable it there.

## Focus

There is a global keyboard-focus baseline in `custom.css`, so most interactive elements get a consistent ring for free:

```css
:focus-visible {
  outline: 2px solid var(--ifm-color-primary);
  outline-offset: 2px;
}
```

Do not remove focus outlines. If a component needs a shadow-style ring instead of an outline, use `--site-focus-ring`.

## Component tokens

Settings for single site components. Change these only to adjust that one component.

| Group | Tokens |
|-------|--------|
| Button | `--ifm-button-background-color`, `--ifm-button-border-color`, `--ifm-button-color` |
| Search popup | `--docsearch-primary-color`, `--docsearch-searchbox-background`, `--docsearch-searchbox-focus-background`, `--docsearch-muted-color`, `--docsearch-key-gradient`, `--docsearch-key-shadow` |
| Showcase | `--site-color-tooltip`, `--site-color-tooltip-background`, `--site-color-checkbox-checked-bg` |
| Misc | `--ifm-code-font-size`, `--ifm-footer-link-hover-color`, `--docusaurus-highlighted-code-line-bg`, `--ifm-navbar-link-color` |

## Breakpoints

Breakpoints are **not** tokens: CSS custom properties cannot be used inside `@media` queries, and the project has no preprocessor. Use these three canonical values so component collapse points stay in sync with the navbar, the sidebar, and the Mobile type sizes:

| Width | Use |
|-------|-----|
| `996px` | Primary. Matches the Docusaurus navbar and sidebar collapse, and the switch to the Mobile type sizes. |
| `768px` | Tablet. |
| `480px` | Mobile. |

`yarn test:css` blocks the `966px` typo (a transposition of `996px`) from coming back.

## Tokens in JavaScript

An inline `style` object or an SVG attribute takes a token directly: `style={{ padding: "var(--site-space-sm)" }}`, `fill="var(--site-white)"`. A chart or canvas library such as ECharts can't resolve CSS variables, so read the value at runtime and redraw when the theme changes:

```js
const color = getComputedStyle(document.documentElement)
  .getPropertyValue("--site-text-primary")
  .trim();
```

## Adding or changing a token

Tokens change in the Figma file first, then in code:

1. Add or change the variable in the Cardano.org Design System file, with a value for every mode, and start its description with the CSS variable it writes to.
2. Mirror it in the matching block of `src/css/custom.css`: `:root` for Light and Desktop, `html[data-theme="dark"]` for Dark, and the `996px` media query for Mobile.
3. Update the tables on this page.

If you genuinely need a value the scales do not cover, raise it in the issue or pull request instead of hardcoding it in a component. Keep the naming consistent with the existing `--site-*` groups.
