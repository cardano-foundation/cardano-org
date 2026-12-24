---
title: Tag
description: Label a category or a filter with a compact pill using the Tag component on cardano.org, as plain text, a link, or a toggle button.
---

import Tag from '@site/src/components/Layout/Tag';

## Tag

`Tag` renders a 35px pill with a short label in Body Small, in one of four styles from the Figma "Tag" component. It renders a `<span>`, a link when `to` is set, or a toggle button when `onClick` is set. Links and buttons get the same hover and pressed layers as the [buttons](./buttons.md).

## When to use

- Categories on a card or a detail page, such as "DeFi" or "Wallet".
- Filters above a list, as toggle buttons. Show the selected filter as `filled`.
- For a state with a colored dot, such as "Open", a vote, or a governance role, use [Status Pill](./status-pill.md).

## Basic Usage

```jsx
import Tag from '@site/src/components/Layout/Tag';
import { translate } from '@docusaurus/Translate';

<Tag label={translate({ id: 'myPage.tag.defi', message: 'DeFi' })} />

<Tag
  variant={active ? 'filled' : 'outline'}
  label={translate({ id: 'myPage.filter.wallets', message: 'Wallets' })}
  onClick={() => toggle('wallets')}
  pressed={active}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | *required* | Tag text, already translated. |
| `variant` | `'outline' \| 'ghost' \| 'muted' \| 'filled'` | `'outline'` | Emphasis. Unknown values fall back to outline. |
| `to` | `string` | - | Link target. Renders the tag as a link. |
| `onClick` | `function` | - | Click handler. Renders the tag as a button. |
| `pressed` | `boolean` | - | Pressed state of a toggle button, sets `aria-pressed`. Only used with `onClick`. |
| `className` | `string` | - | Extra class on the tag. |

## Live Preview

<div className="component-demo">

<div style={{display: 'flex', flexWrap: 'wrap', gap: '0.75rem'}}>
  <Tag label="Tag" variant="outline" />
  <Tag label="Tag" variant="ghost" />
  <Tag label="Tag" variant="muted" />
  <Tag label="Tag" variant="filled" />
</div>

</div>

## Variants

| Variant | Use | Look |
|---|---|---|
| `filled` | High emphasis, the selected filter | Brand blue fill, Clarity text |
| `outline` | Default | Accent border and text |
| `ghost` | Default on busy surfaces | Text-color border, strong tint fill |
| `muted` | Inactive | Purple border, text in the primary color, strong tint fill |

## Accessibility

- A filter tag is a real `<button type="button">` with `aria-pressed` when you pass `pressed`.
- A tag with `to` is a Docusaurus `Link`.
- Every variant keeps its text at a readable contrast on the page, card, and raised surfaces.

## Translation

The consumer passes `label` already translated.

## Styling

- Colors come from `--site-text-accent`, `--site-text-primary`, `--site-tint-strong`, `--site-purple`, `--site-surface-brand`, and `--site-text-on-brand`, so dark mode follows the theme.
- The Figma ghost fill (`#ECF1FF`) is not a token; the component uses `--site-tint-strong`, as the dark variant does in Figma.
- `className` is for spacing only.

## Related components

- [Status Pill](./status-pill.md): a state, vote, or role with a colored dot.
- [Buttons](./buttons.md): actions.
