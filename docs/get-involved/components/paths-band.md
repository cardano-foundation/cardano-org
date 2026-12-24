---
title: Paths Band
description: Guide readers through several pages in order with a brand-blue band of step links using the PathsBand component on cardano.org.
---

import PathsBand from '@site/src/components/Layout/PathsBand';

## PathsBand

`PathsBand` renders a full-width brand-blue band with a short title in capitals and a subtitle on the left, and a row of step links joined by arrows on the right. It implements the Figma "Band / Paths Bar". Below 996px the title block and the steps stack.

## When to use

- A guided path through a few pages in a fixed order, such as "Get started", then "Write smart contracts", then "Run a stake pool".
- For unordered links to related pages, use [Link Card Row](./link-card-row.md).
- For a single call to action, use [Page CTA](./page-cta.md).

## Basic Usage

```jsx
import PathsBand from '@site/src/components/Layout/PathsBand';
import { translate } from '@docusaurus/Translate';

<PathsBand
  title={translate({ id: 'myPage.paths.title', message: 'Guided paths' })}
  subtitle={translate({ id: 'myPage.paths.subtitle', message: 'Step-by-step on the Developer Portal' })}
  items={[
    { to: '/get-started', label: translate({ id: 'myPage.paths.start', message: 'Get Started' }) },
    { to: '/smart-contracts', label: translate({ id: 'myPage.paths.contracts', message: 'Write Smart Contracts' }) },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `ReactNode` | *required* | Band title, already translated. Shown in capitals. |
| `subtitle` | `ReactNode` | - | Line under the title, already translated. |
| `items` | `{ to, label }[]` | `[]` | Steps in order. `to` is the link target and the React key, so keep it unique. `label` is the translated text. |
| `headingLevel` | `number` | `2` | Heading level of the title, 1 to 6, or 0 for no heading. The look stays the same. |
| `className` | `string` | - | Extra class on the band. |

## Live Preview

<div className="component-demo">

<PathsBand
  title="Guided paths"
  subtitle="Step-by-step on the Developer Portal"
  headingLevel={3}
  items={[
    { to: '/get-started', label: 'Get Started' },
    { to: '/smart-contracts', label: 'Write Smart Contracts' },
    { to: '/programmable-tokens', label: 'Create Native Tokens' },
    { to: '/stake-pool-operation', label: 'Run a Stake Pool' },
  ]}
/>

</div>

## Accessibility

- The title is a heading (`h2` by default) for the document outline; `headingLevel` changes the element only.
- The steps are an ordered list of links. The arrows between them are `aria-hidden`.
- Links show an underline on hover and a Clarity focus ring on the blue band.

## Translation

The consumer passes `title`, `subtitle`, and every `label` already translated.

## Styling

- Background `--site-surface-brand`, text `--site-text-on-brand`, the same in both themes.
- `className` is for outer spacing.

## Related components

- [Link Card Row](./link-card-row.md): unordered links at the end of a page.
- [Page CTA](./page-cta.md): a closing call to action.
