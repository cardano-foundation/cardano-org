---
title: Arrow Button
description: Add a round previous or next arrow control to a carousel or pager using the ArrowButton component on cardano.org.
---

import ArrowButton from '@site/src/components/Layout/ArrowButton';

## ArrowButton

`ArrowButton` renders an arrow control in an 80 by 80 pixel target, in one of three styles from the Figma "Button / Arrow" set: a plain arrow, an arrow in an outlined circle, or an arrow in a filled circle. It renders a `<button>`, or a link when `to` is set. Colors follow the text and page tokens, so the filled circle is Obsidian in light mode and Clarity in dark mode. On hover the arrow turns to the accent color and nudges in its direction.

## When to use

- Previous and next controls of a carousel or a slide show.
- Paging through a list where a round control fits the design.
- For a horizontal row of cards that already brings its own arrows, use [Horizontal Scroller](./horizontal-scroller.md).
- For a text action, use a [button](./buttons.md) or [Arrow Link](./arrow-link.md).

## Basic Usage

```jsx
import ArrowButton from '@site/src/components/Layout/ArrowButton';
import { translate } from '@docusaurus/Translate';

<ArrowButton
  variant="outline"
  label={translate({ id: 'myPage.carousel.previous', message: 'Previous slide' })}
  onClick={showPrevious}
  disabled={index === 0}
/>
<ArrowButton
  variant="outline"
  direction="right"
  label={translate({ id: 'myPage.carousel.next', message: 'Next slide' })}
  onClick={showNext}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | *required* | Accessible name, already translated, such as "Next slide". Not shown. |
| `direction` | `'left' \| 'right'` | `'left'` | Direction of the arrow. |
| `variant` | `'plain' \| 'outline' \| 'filled'` | `'plain'` | Plain arrow, arrow in an outlined circle, or arrow in a filled circle. Unknown values fall back to plain. |
| `onClick` | `function` | - | Click handler of the button. |
| `to` | `string` | - | Link target. Renders a link instead of a button. |
| `disabled` | `boolean` | `false` | Disables the button and dims it, for example at the end of a carousel. Buttons only. |
| `size` | `number` | `80` | Width and height in pixels. The arrow scales with it. |
| `className` | `string` | - | Extra class on the control. |

## Live Preview

<div className="component-demo">

<div style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center'}}>
  <ArrowButton label="Previous" variant="plain" />
  <ArrowButton label="Previous" variant="outline" />
  <ArrowButton label="Previous" variant="filled" />
  <ArrowButton label="Next" variant="filled" direction="right" />
  <ArrowButton label="Next" variant="outline" direction="right" disabled />
</div>

</div>

## Accessibility

- The control is a real `<button type="button">` or a link, with `label` as its `aria-label`. The SVG is `aria-hidden`.
- Keyboard focus shows the global focus ring around the round target.
- The hover nudge uses `--site-nudge`, which is zero with reduced motion.

## Translation

The consumer passes `label` already translated.

## Styling

- Colors come from `--site-text-primary`, `--site-surface-page`, and `--site-text-accent` (hover), so dark mode needs no extra CSS.
- `size` scales the whole control. Use `className` for placement.

## Related components

- [Horizontal Scroller](./horizontal-scroller.md): a scrolling row of cards with its own arrows.
- [Buttons](./buttons.md): text actions.
