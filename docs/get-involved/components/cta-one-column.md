---
title: CTA One Column
description: Render a centered call to action with an optional title, text, and a cream button using the CtaOneColumn component on cardano.org.
---

import BackgroundWrapper from '@site/src/components/Layout/BackgroundWrapper';
import BoundaryBox from '@site/src/components/Layout/BoundaryBox';
import CtaOneColumn from '@site/src/components/Layout/CtaOneColumn';

## CtaOneColumn

A single centered column with an optional heading, an optional paragraph, and one cream button below. The wrapper sets light text (`--site-text-on-brand`), so it is meant to sit inside a dark or colored [Background Wrapper](./background-wrapper.md) such as `solidBlue`, `ada`, or `gradientDark`. On a light background the title and text are invisible.

`ExplainerPage` uses this component for its closing call-to-action band, and pages such as `/learn`, `/exchanges`, `/developers`, `/solutions`, `/ouroboros`, and the stake pool pages use it directly.

## Basic Usage

```jsx
import BackgroundWrapper from '@site/src/components/Layout/BackgroundWrapper';
import BoundaryBox from '@site/src/components/Layout/BoundaryBox';
import CtaOneColumn from '@site/src/components/Layout/CtaOneColumn';
import { ACADEMY_CTA_URL } from '@site/src/data/learningPath';
import { translate } from '@docusaurus/Translate';

<BackgroundWrapper backgroundType="gradientDark">
  <BoundaryBox>
    <CtaOneColumn
      headingLevel={2}
      title={translate({ id: "learn.cta.title", message: "Want a certificate at the end? The Cardano Academy offers free courses on everything above." })}
      buttonLabel={translate({ id: "learn.cta.button", message: "Explore the Academy" })}
      buttonLink={ACADEMY_CTA_URL}
    />
  </BoundaryBox>
</BackgroundWrapper>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Optional heading, an `<h1>` by default (see `headingLevel`). Skipped when empty. |
| `text` | `string` | - | Optional paragraph below the title, rendered as a plain string (no markdown parsing). Skipped when empty. |
| `buttonLabel` | `string` | - | Label of the button. The button is always rendered, so always pass a label. |
| `buttonLink` | `string` | - | Target of the button, passed to the Docusaurus `Link`, so internal paths and external URLs both work. |
| `headingLevel` | `number` | `1` | Heading level of the title, 1 to 6. The look stays the same, so the level can follow the page outline, for example `2` below a page hero. |
| `className` | `string` | - | Extra class on the outer element. |

## Live Preview

<BackgroundWrapper backgroundType="solidBlue">
  <BoundaryBox>
    <CtaOneColumn
      title="Talk to the Cardano Foundation's Core Integrations team"
      text="Reach out for tailored support, real-time updates, and integration queries."
      buttonLabel="Contact the Core Integrations team"
      buttonLink="/contact"
      headingLevel={2}
    />
  </BoundaryBox>
</BackgroundWrapper>

## Notes

- The title uses Headline 2 (36px, 28px at 996px and below), centered with balanced lines, so a full sentence fits on two lines on desktop.
- Consumers pass already translated strings (`translate()` calls). The component itself contains no text.
- `text` is rendered as is. If you need links or bold text inside the paragraph, use [Title With Text](./title-with-text.md) instead, which parses markdown-like syntax.
- The button is a `button button--secondary` with the `buttonOnBand` override: Clarity with Obsidian text in both themes, as the Brand button of the Figma "Banner / CTA". Size, hover, and pressed states come from the global [Buttons](./buttons.md). It only looks right on a dark or colored background.
- For a call to action on the normal page background, use [Page CTA](./page-cta.md).
- For a two-column variant with a button on either side, see [CTA Two Column](./cta-two-column.md).
