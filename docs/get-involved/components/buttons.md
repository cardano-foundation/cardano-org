---
title: Buttons
description: Use the restyled Infima button classes on cardano.org for primary, secondary, accent, outline, and ghost actions, with an optional trailing arrow.
---

## Buttons

Buttons are plain Infima classes on a `<Link>`, `<a>`, or `<button>`, restyled in `src/css/custom.css` to match the Figma "Button" component: a 50px pill with the label in Chivo Light at the body size. Colors come from the semantic tokens, so every variant follows the light and dark theme without extra CSS.

The restyle applies inside the Web 2026 scope only, the `web2026` class: the redesigned pages set it with `<Layout wrapperClassName="web2026">`, and the footer and the navbar menus carry it too. Elsewhere buttons keep the earlier Infima look until the page is redesigned, and the Accent, Ghost, and arrow variants have no styles there.

There is no React component: add the classes to the element you already render.

## When to use

- A clear action, such as "Get started" or "Download". Use one Primary button per section, and lower-emphasis variants for the actions next to it.
- For a text link with a chevron, such as "See all news", use [Arrow Link](./arrow-link.md).
- For a round previous or next control in a carousel, use [Arrow Button](./arrow-button.md).
- For a filter or category label, use [Tag](./tag.md).

## Basic Usage

```jsx
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';

<Link className="button button--primary" to="/get-started">
  <Translate id="myPage.cta.start">Get started</Translate>
</Link>

<Link className="button button--outline button--primary button--arrow" to="/developers">
  <Translate id="myPage.cta.build">Start building</Translate>
</Link>
```

## Variants

Emphasis runs from Primary down to Ghost. Combine `button` with one variant class:

| Figma variant | Classes | Light | Dark |
|---|---|---|---|
| Primary | `button button--primary` | Brand blue, Clarity text | Same |
| Secondary | `button button--secondary` | Obsidian, Clarity text | Clarity, Obsidian text |
| Accent | `button button--accent` | Photon, Obsidian text | Same |
| Outline | `button button--outline button--primary` | Blue border and text | Photon border and text |
| Ghost | `button button--ghost` | Outline with a weak blue tint | Photon outline with a weak tint |

A `.button` without a variant looks like Primary. `button--outline button--secondary` gives a neutral outline in the text color, for a secondary action next to an outline button.

<div className="web2026" style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', margin: '1rem 0'}}>
  <button className="button button--primary">Primary</button>
  <button className="button button--secondary">Secondary</button>
  <button className="button button--accent">Accent</button>
  <button className="button button--outline button--primary">Outline</button>
  <button className="button button--ghost">Ghost</button>
</div>

## Modifiers

| Class | Effect |
|---|---|
| `button--arrow` | Adds the trailing arrow icon from the design (Figma: Icon on). It takes the label color. |
| `button--lg` | Same as the default size. Figma has one button size, so existing `button--lg` buttons keep the 50px height. |
| `button--sm` | Compact size for dense UI such as toolbars, table rows, and inline retry buttons. Not in Figma. |
| `button--block` | Full width of the container. |
| `button--pill-white` | White pill for brand-blue and navy bands, with its own size and type. Combine with `button` only. |

<div className="web2026" style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', margin: '1rem 0', alignItems: 'center'}}>
  <button className="button button--primary button--arrow">With arrow</button>
  <button className="button button--accent button--arrow">With arrow</button>
  <button className="button button--primary button--sm">Small</button>
</div>

## States

- **Hover** lays a 10% layer of the label color over the button, **active** (pressed) a 20% layer, as in the Figma states. The layer is an inset `box-shadow`, so it works on outline buttons too.
- **Disabled** (`disabled` attribute or `.disabled` class) dims the button to 65% and blocks clicks.
- **Focus** uses the global keyboard ring (`:focus-visible`). `button--pill-white` switches it to white for blue bands.

## Accessibility

- Use `<button>` for actions on the page and `<Link>` for navigation. Never put `button` classes on a `<div>`.
- The arrow from `button--arrow` is a CSS pseudo-element, so screen readers do not announce it.
- Labels wrap below 996px, so long translations do not push the page wider than the screen.

## Translation

The label is your own text, so wrap it in `<Translate>` or `translate()` like any other string.

## Styling

- The rules sit in the "Buttons" block of `src/css/custom.css`. They use an extra `html` (and `body`) in the selector, so they win over Infima's own rules by specificity and keep working after the production build reorders CSS.
- The variants set Infima's `--ifm-button-background-color`, `--ifm-button-border-color`, and `--ifm-button-color`. The hover and active layers read `--site-button-state`.
- A component that needs a one-off button should still start from these classes and adjust spacing only, not colors.

## Related components

- [Arrow Link](./arrow-link.md): text link with a chevron.
- [Arrow Button](./arrow-button.md): round arrow control for carousels.
- [Tag](./tag.md): compact category and filter labels.
