---
title: Boundary Box
description: Constrain content to the page boundary with consistent horizontal padding using the BoundaryBox component.
---

import BoundaryBox from "@site/src/components/Layout/BoundaryBox";

## Boundary Box

[`<BoundaryBox>`](/docs/get-involved/components/boundary-box) ensures consistent boundaries of its children on all screen sizes. 

:::info

Usually you put everything inside a [`<BoundaryBox>`](/docs/get-involved/components/boundary-box) except a [`<BackgroundWrapper>`](/docs/get-involved/components/background-wrapper).

:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `node` | - | Content to keep inside the page boundary. |
| `className` | `string` | - | Extra class on the wrapper. Other props, such as `id`, are passed to the wrapper as well. |
| `wide` | `boolean` | `false` | Use the Web 2026 page width: content up to `--site-content-max` (1280px) with `--site-page-margin` on each side (20px on a phone, up to 80px on Desktop). Without it the box is at most 1200px wide with 60px margins, 30px on phones. |

## Example

[`<BoundaryBox>`](/docs/get-involved/components/boundary-box) is just a wrapper component. It is used to wrap other elements or components as shown:

```
<BoundaryBox>
  This is how<br />
  text looks like<br />
  in a boundary box.
</BoundaryBox>  
```

### Result
<BoundaryBox>
  This is how<br />
  text looks like<br />
  in a boundary box.
</BoundaryBox>  

### Web 2026 page width

Pages built on the Web 2026 design use the `wide` prop, so their content lines up with the redesigned navbar, footer, and page heroes:

```
<BoundaryBox wide>
  Content at the Web 2026 page width.
</BoundaryBox>
```
