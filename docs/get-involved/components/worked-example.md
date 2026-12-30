---
title: Worked Example
description: Show a formula worked through term by term, such as a fee or minimum ada calculation, using the WorkedExample component on cardano.org.
---

import WorkedExample from '@site/src/components/Layout/WorkedExample';

## WorkedExample

The worked example card of the Figma "Block / Worked Example" (still marked work in progress in Figma). An all-caps eyebrow, a Headline 4 title, the terms of a formula in one row between hairlines, and a closing note. Each term shows its value (with its operator, such as "+ 67") and a short label below it; the result term is in the accent color. Below 996px each term takes its own line, value on the left and label on the right.

## When to use

- To walk through a calculation with real numbers, such as a transaction fee or the minimum ada of an output.
- In the design the card sits below a [Featured Title With Text](./featured-title-with-text.md) that explains the formula. Place the two after each other.
- For headline numbers without a formula, use [Stat Figure](./stat-figure.md).

## Basic Usage

```jsx
import WorkedExample from '@site/src/components/Layout/WorkedExample';
import { translate } from '@docusaurus/Translate';

<WorkedExample
  title={translate({ id: 'myPage.example.title', message: 'An ada-only output of about 67 bytes' })}
  terms={[
    { value: '160', label: translate({ id: 'myPage.example.overhead', message: 'Bytes of fixed overhead' }) },
    { value: '+ 67', label: translate({ id: 'myPage.example.bytes', message: 'Bytes in the output' }) },
    { value: '× 4,310', label: translate({ id: 'myPage.example.perByte', message: 'Lovelace per byte' }) },
    { value: '= 978,370', label: translate({ id: 'myPage.example.locked', message: 'Lovelace locked' }) },
    { value: '≈ 1 ada', label: translate({ id: 'myPage.example.minimum', message: 'Minimum ada' }), result: true },
  ]}
  note={translate({ id: 'myPage.example.note', message: 'Add a native token or an inline datum and the output grows, so the minimum ada it must hold goes up too.' })}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | *required* | Title of the example. |
| `terms` | `Array<{ value, label, result }>` | *required* | Terms in reading order. `value` includes its operator. `result: true` shows the value in the accent color. Five terms fit one row at full width. |
| `eyebrow` | `string` | "Worked example" | Small all-caps line above the title. The default is translated (`workedExample.eyebrow`). |
| `note` | `string` | - | Text below the terms. Supports `[label](url)` links and `**bold**`. |
| `headingLevel` | `number` | `3` | Heading level of the title, 1 to 6. The look stays the same. |
| `className` | `string` | - | Extra class on the wrapper. |

## Live Preview

<div className="component-demo">

<WorkedExample
  title="An ada-only output of about 67 bytes"
  terms={[
    { value: "160", label: "Bytes of fixed overhead" },
    { value: "+ 67", label: "Bytes in the output" },
    { value: "× 4,310", label: "Lovelace per byte" },
    { value: "= 978,370", label: "Lovelace locked" },
    { value: "≈ 1 ada", label: "Minimum ada", result: true },
  ]}
  note="Add a native token or an inline datum and the output grows, so the minimum ada it must hold goes up too."
/>

</div>

## Accessibility

- The terms are a list, read in order with value and label together.
- The title is an `<h3>` by default, below the section title of the block above it.

## Translation

- Title, labels, and note are passed in already translated. Values are numbers with operators; format them for the locale where needed.
- The component translates only the default eyebrow (`workedExample.eyebrow`).

## Styling

- Values use the Headline 2 size (`--site-fs-h2`), labels Body Small, the note Body Base in `--site-text-secondary`.
- On desktop the terms share the row in equal columns, but a term never gets narrower than its one-line value. On narrow desktops (997 to about 1200px) a long value takes room from the shorter terms instead of running over the divider. Labels wrap.
- Hairlines and term separators use `--site-border`, so the card follows the theme.

## Related components

- [Featured Title With Text](./featured-title-with-text.md): the intro above the card.
- [Stat Figure](./stat-figure.md): headline numbers.
