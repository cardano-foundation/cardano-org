---
title: Search Field
description: Filter a list on the page with a search input and an optional sort button using the SearchField component on cardano.org.
---

import SearchField from '@site/src/components/Layout/SearchField';

## SearchField

`SearchField` renders a search input with a magnifier glyph and, optionally, a button next to it, such as a sort toggle. On desktop the field is 60px tall with a 12px radius, as in the Figma "Search" component; below 996px it turns into the pill from "Mobile / Search". The input is controlled: the page keeps the value and filters its own list.

## When to use

- A search box that filters a list or a grid on the same page, such as apps, events, or ambassadors.
- Not for the site search: that is the Algolia search in the navbar.

## Basic Usage

```jsx
import SearchField from '@site/src/components/Layout/SearchField';
import { translate } from '@docusaurus/Translate';

const [query, setQuery] = useState('');

<SearchField
  label={translate({ id: 'myPage.search.label', message: 'Search apps' })}
  placeholder={translate({ id: 'myPage.search.placeholder', message: 'Search tools, SDKs, APIs, docs...' })}
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  buttonLabel={translate({ id: 'myPage.search.sort', message: 'Newest' })}
  onButtonClick={toggleSort}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | *required* | Accessible name of the input, already translated. |
| `value` | `string` | - | Current value. |
| `onChange` | `function` | - | Change handler, receives the input event. |
| `placeholder` | `string` | - | Placeholder text, already translated. |
| `id` | `string` | - | `id` of the input. |
| `name` | `string` | - | `name` of the input. |
| `buttonLabel` | `ReactNode` | - | Label of the optional button, already translated. The button shows only with a label. |
| `onButtonClick` | `function` | - | Click handler of the button. |
| `buttonVariant` | `'light' \| 'dark'` | `'light'` | `light` is outlined on the page surface, `dark` has a navy fill. |
| `className` | `string` | - | Extra class on the outer element. |

## Live Preview

<div className="component-demo">

<SearchField label="Search" placeholder="Search tools, SDKs, APIs, docs..." buttonLabel="Newest" buttonVariant="dark" />

<div style={{marginTop: '1rem'}}>
  <SearchField label="Search" placeholder="Search tools, SDKs, APIs, docs..." buttonLabel="Newest" />
</div>

</div>

## Accessibility

- The input is `type="search"` with `label` as its `aria-label`. The glyphs are `aria-hidden`.
- Keyboard focus draws the focus ring around the whole field, not only the bare input.
- The placeholder uses `--site-text-secondary`. The Figma placeholder grey (`#D4D4D4`) does not meet contrast on the page surface.

## Translation

The consumer passes `label`, `placeholder`, and `buttonLabel` already translated.

## Styling

- Surface `--site-surface-page`, border `--site-border` (desktop) or `--site-text-secondary` (mobile), accent border on focus. All switch with the theme.
- The Figma border grey (`#E5E2E2`) is not a token; the field uses `--site-border`.
- `className` is for spacing and width.

## Related components

- [Tag](./tag.md): filter toggles to show next to the search field.
