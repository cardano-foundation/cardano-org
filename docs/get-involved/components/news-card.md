---
title: News Card
description: A news or event teaser with image, source, date, title, excerpt, and tags, as a card or a full-width row, using the NewsCard component on cardano.org.
---

import NewsCard from '@site/src/components/Layout/NewsCard';

## NewsCard

`NewsCard` is a news or event teaser that links as a whole. The `article` layout is the Figma "Card / News Article": the image on top, a line with source and date, the title, an excerpt, and tag pills. The `row` layout is the Figma "Card / News": a full-width row with a meta column on the left, the title and excerpt in the middle, and the image on the right, for listings. Below 996px both become stacked mobile cards, with the category in the meta line instead of the tag pills.

## When to use

- The latest news on the homepage, which `LatestNewsSection` builds from these cards in a three-column grid.
- A list of news or events on a page of its own, with the `row` layout.
- For a link to a topic page without a date or image, use [Learn Link Card](./learn-link-card.md).

## Basic Usage

```jsx
import NewsCard from '@site/src/components/Layout/NewsCard';

<NewsCard
  to={post.permalink}
  image={post.image}
  source={post.authors[0].name}
  date="Oct 8, 2026"
  title={post.title}
  excerpt={post.description}
  category="Ecosystem"
  tags={['Ecosystem', 'Foundation']}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `to` | `string` | *required* | Link target. |
| `title` | `node` | *required* | Headline. |
| `image` | `string` | - | Image path or URL, resolved with the base URL. |
| `imageAlt` | `string` | `""` | Alt text. Leave it empty when the image only decorates the headline. |
| `excerpt` | `node` | - | One or two sentences below the title. |
| `source` | `node` | - | Publisher or author, for example "Cardano Foundation". |
| `date` | `node` | - | Formatted date. |
| `category` | `node` | - | Main category, shown in the meta line on the row layout and on phones. |
| `tags` | `node[]` | `[]` | Tag labels, shown as pills on the desktop article card. One or two read best. |
| `layout` | `string` | `"article"` | `"article"` or `"row"`. |
| `headingLevel` | `number` | `3` | Heading level of the title, 1 to 6. The look stays the same. |
| `className` | `string` | - | Extra class on the card. |

## Live Preview

<div className="component-demo">

<div style={{maxWidth: '420px'}}>
  <NewsCard
    to="/news"
    image="/img/og/default.jpg"
    source="Cardano Foundation"
    date="Oct 8, 2026"
    title="Cardano Foundation's .ada bid advances in ICANN's New gTLD Program"
    excerpt="Excepteur sint occaecat cupidatat deserunt mollit non ettes proident, Sunt in culpa qui officia deserunt mollit."
    category="Ecosystem"
    tags={['Ecosystem', 'Foundation']}
  />
</div>

</div>

## Variants

The `row` layout, for listings:

<NewsCard
  layout="row"
  to="/news"
  image="/img/og/default.jpg"
  source="Cardano Community"
  date="Oct 12, 2026"
  category="Events"
  title="Cardano Foundation makes a transparency-first case for tokenized assets at TOKEN2049"
  excerpt="Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit."
/>

## Accessibility

- The whole card is one link with the global focus ring. The title is a heading at `headingLevel`, so a list of cards can be navigated by heading.
- The image has an empty `alt` by default, because the title says what the card is about. Pass `imageAlt` when the image carries information of its own.
- The hover transition is off for readers who prefer reduced motion.

## Translation

- The title, excerpt, source, date, category, and tags come from the caller, already translated or formatted for the locale.
- The component translates the "Tags" label itself, with the ID `newsCard.tags`.
- When the meta line wraps, as it does with long dates or sources in narrow columns, each rule or bullet stays with the item after it. A separator that would start a line is hidden, so no line starts or ends with one.

## Styling

- The meta line and the tag pills use `--site-text-accent`. On the row layout in dark mode the meta column uses `--site-purple`.
- The article image keeps a 420 by 236 ratio, and the same shape on phones and tablets. On the row layout the image is on the right and comes first on phones.
- In dark mode the image has a hairline in `--site-border`, so dark thumbnails stand out from the page.
- `className` sets the width or the spacing in a layout of your own.

## Related components

- [Learn Link Card](./learn-link-card.md): a link card to a topic page.
- [Tag](./tag.md): a category or filter label on its own.
