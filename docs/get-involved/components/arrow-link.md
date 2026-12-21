---
title: Arrow Link
description: Show a text link with a trailing chevron, such as "See all news", using the ArrowLink component on cardano.org.
---

import ArrowLink from '@site/src/components/Layout/ArrowLink';

## ArrowLink

`ArrowLink` renders a text link in the body size, semibold, followed by a small chevron. At rest it uses the text color; on hover it turns to the accent color (brand blue in light mode, Photon in dark mode) and shows an underline under the text. While pressed it dims to 70%. It implements the Figma "Link" component.

## When to use

- A "see all" or "read more" link under a section, a card list, or a news teaser.
- For a call to action that needs more weight, use a [button](./buttons.md).
- For several "where to go next" links at the end of a page, use [Link Card Row](./link-card-row.md).

## Basic Usage

```jsx
import ArrowLink from '@site/src/components/Layout/ArrowLink';
import Translate from '@docusaurus/Translate';

<ArrowLink to="/news">
  <Translate id="myPage.news.all">See all news</Translate>
</ArrowLink>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `to` | `string` | *required* | Link target, a site path or an external URL. Goes through Docusaurus `Link`. |
| `children` | `ReactNode` | *required* | Link text, already translated. |
| `showIcon` | `boolean` | `true` | Shows the chevron after the text. |
| `className` | `string` | - | Extra class on the link. |

## Live Preview

<div className="component-demo">

<ArrowLink to="/news">See all news</ArrowLink>

</div>

## Accessibility

- The chevron is an inline SVG marked `aria-hidden`, so the accessible name is the text only.
- Keyboard focus shows the global focus ring and the same accent color and underline as hover.

## Translation

The consumer passes the link text already translated.

## Styling

- Colors: `--site-text-primary` at rest, `--site-text-accent` on hover and focus. Both switch with the theme.
- The underline is a 1.5px inset shadow at the bottom of the text's line box, so it sits under the text and not under the chevron.
- `className` is for spacing only.

## Related components

- [Buttons](./buttons.md): for actions with more emphasis.
- [Link Card Row](./link-card-row.md): a row of link cards at the end of a page.
