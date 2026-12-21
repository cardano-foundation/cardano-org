---
title: Feature Icon
description: Show an icon from the cardano.org icon library, such as feature, social, navbar, and app icons, in light and dark mode with the FeatureIcon component.
---

import FeatureIcon from '@site/src/components/Layout/FeatureIcon';

## FeatureIcon

`FeatureIcon` renders one icon from the Figma icon sets as an image. Feature and social icons have a light and a dark file and switch with the theme; navbar and app icons look the same in both themes. The SVG files live in `static/img/web2026/icons/<set>/`.

## When to use

- A feature list, card, or step that needs one of the two-tone feature icons.
- A social link, a navbar icon, or an app tile from the design.
- For an icon framed in a tinted tile on a page hero, use [Icon Hero](./icon-hero.md).

## Basic Usage

```jsx
import FeatureIcon from '@site/src/components/Layout/FeatureIcon';

<FeatureIcon name="wallet" />
<FeatureIcon set="social" name="x" size={32} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | *required* | Icon name within the set, see the table below. An unknown name renders nothing. |
| `set` | `'feature' \| 'social' \| 'button' \| 'app'` | `'feature'` | Icon set. |
| `size` | `number` | per set | Width and height in pixels. Defaults to the size in the design: 30 (feature), 28 (social), 40 (button), 60 (app). |
| `alt` | `string` | `''` | Text alternative, already translated. Empty marks the icon as decorative. |
| `className` | `string` | - | Extra class on the image. |

## Sets

| Set | Figma component | Names | Theme |
|---|---|---|---|
| `feature` | Icon / Feature | `money`, `exchange`, `build`, `doc`, `talent`, `wallet`, `link`, `overview`, `code`, `eye`, `gear`, `list`, `sun`, `eth`, `profile`, `block` | Blue with a Photon dot in light mode, Clarity with a Photon dot in dark mode |
| `social` | Icon / Social | `x`, `facebook`, `linkedin`, `telegram`, `reddit`, `stack-exchange`, `meetup`, `forum` | Obsidian outline in light mode, Clarity in dark mode |
| `button` | Button / Icon | `sun`, `moon`, `github`, `discord` | Purple disc, the same in both themes |
| `app` | Icon / App | `blue`, `yellow`, `purple` | Brand-color tile with a sparkle, the same in both themes |

The module also exports `FEATURE_ICON_SETS`, an object with the names per set.

## Live Preview

<div className="component-demo">

<div style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center'}}>
  <FeatureIcon name="money" />
  <FeatureIcon name="exchange" />
  <FeatureIcon name="build" />
  <FeatureIcon name="doc" />
  <FeatureIcon name="talent" />
  <FeatureIcon name="wallet" />
  <FeatureIcon name="link" />
  <FeatureIcon name="overview" />
  <FeatureIcon name="code" />
  <FeatureIcon name="eye" />
  <FeatureIcon name="gear" />
  <FeatureIcon name="list" />
  <FeatureIcon name="sun" />
  <FeatureIcon name="eth" />
  <FeatureIcon name="profile" />
  <FeatureIcon name="block" />
</div>

<div style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginTop: '1rem'}}>
  <FeatureIcon set="social" name="x" />
  <FeatureIcon set="social" name="facebook" />
  <FeatureIcon set="social" name="linkedin" />
  <FeatureIcon set="social" name="telegram" />
  <FeatureIcon set="social" name="reddit" />
  <FeatureIcon set="social" name="stack-exchange" />
  <FeatureIcon set="social" name="meetup" />
  <FeatureIcon set="social" name="forum" />
  <FeatureIcon set="button" name="github" />
  <FeatureIcon set="button" name="discord" />
  <FeatureIcon set="app" name="blue" />
  <FeatureIcon set="app" name="yellow" />
  <FeatureIcon set="app" name="purple" />
</div>

</div>

## Accessibility

- Icons are decorative by default (`alt=""` and `aria-hidden`). Inside a link or button, give the link or button its accessible name instead.
- Pass `alt` only when the icon stands alone and carries meaning.

## Translation

Pass `alt` already translated.

## Styling

- Feature and social icons use Docusaurus `ThemedImage`, which shows the light or dark file for the active theme.
- The artwork colors are fixed in the files. The feature icons use the brand blue `#0033AD`; Figma flags its blue `#004FFE` as not a token.
- `className` is for spacing and alignment.

## Related components

- [Icon Hero](./icon-hero.md): an icon in a tinted tile with a halo.
- [Follow Cardano](./follow-cardano.md): a title with icon links to Cardano's social channels.
