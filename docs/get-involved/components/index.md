---
sidebar_position: 1
title: Overview
description: Reference for cardano.org's shared React component library. Find the component for a common need, from page heroes and section titles to tabs, FAQs, and modals.
---

## Overview

Shared components are the default on cardano.org. Before you write a component or page markup, find your need in the table below and use the component it points to. If a component almost fits, extend it with an additive prop instead of copying it. The [Component Guidelines](../component-guidelines.md) explain when a page-specific component is fine and what a new shared component needs.

## Find the right component

### Page structure

| I need | Use |
|---|---|
| A page hero with breadcrumb, title, text, "In short" summary, and artwork | [Site Hero](./site-hero.md). The homepage uses [Welcome Hero](./welcome-hero.md) |
| An icon framed in a rounded tile | [Icon Hero](./icon-hero.md) |
| A complete explainer page with hero, sections, FAQ, and call to action | [Explainer Page](./explainer-page.md) |
| A page shell for an /insights data page | [Insights Layout](./insights-layout.md), [Insights Footer](./insights-footer.md) |
| Open Graph and Twitter card meta tags | [Open Graph Info](./open-graph-info.md) |
| The site navbar, its mega menus, promo tiles, and icon links | [Navbar](./navbar.md), configured in `src/data/navbar.js` |
| The site footer, its link columns, social icons, and legal links | [Footer](./footer.md), configured in `docusaurus.config.js` |
| Content constrained to the page width | [Boundary Box](./boundary-box.md) |
| A section background (zoom, plain, light) | [Background Wrapper](./background-wrapper.md) |
| Vertical spacing between blocks | [Spacer Box](./spacer-box.md) |
| A labeled section divider with an anchor | [Divider](./divider.md) |
| Decorative lines that connect sections | [Connection Line](./connection-line.md) |

### Text and layout

| I need | Use |
|---|---|
| A section title with text, list, and optional button, or a compact eyebrow and accent title block | [Title With Text](./title-with-text.md) |
| A large title on the left, lead, text, and button on the right | [Featured Title With Text](./featured-title-with-text.md) |
| An audience block with text, "Built for" list, and a large photo | [Solution Block](./solution-block.md) |
| A formula worked through term by term, such as a fee calculation | [Worked Example](./worked-example.md) |
| Ordered how-to steps, as a list or a timeline | [Numbered Steps](./numbered-steps.md) |
| A chart | [EChart](./echart.md) |
| Headline numbers, alone or in a row of equal columns, or on a tall card with an eyebrow | [Stat Figure](./stat-figure.md) |
| Two or three headline figures with gradient artwork under a section title | [Stats Block](./stats-block.md), or a single [Stat Highlight Card](./stat-highlight-card.md) |
| A responsive grid of cards or tiles that wraps by item width | [Grid](./grid.md). For filterable app cards use [App Grid](./app-grid.md) |
| Plain paragraphs in one or two columns | [One Column Box](./one-column-box.md), [Two Column Box](./two-column-box.md) |
| Main content with a sidebar | [Two Column Layout](./two-column-layout.md) |
| A dotted icon illustration next to text | [Dotted Image With Text](./dotted-image-with-text.md) |
| Numbered rows of icon, title, and text, optionally next to an intro column | [Proof Points List](./proof-points-list.md) |
| An "In plain terms" explainer, as a full-width banner or a card next to body copy | [Highlight Callout](./highlight-callout.md) |
| A call to action inside a colored band | [CTA One Column](./cta-one-column.md), [CTA Two Column](./cta-two-column.md) |
| A rounded call to action banner with a spot illustration, on the normal background | [Page CTA](./page-cta.md) |
| A square spot illustration picked by number | [Spot Illustration](./spot-illustration.md) |
| A role or persona card | [Role Card](./role-card.md) |
| A numbered concept card with an eyebrow, a title, and body text | [Feature Card](./feature-card.md) |
| A link card to a topic page with a number, an arrow, and an illustration | [Learn Link Card](./learn-link-card.md) |
| A news or event teaser, as a card or a full-width row | [News Card](./news-card.md) |
| Decorative gradient discs and arcs for a card or banner background | [Gradient Art](./gradient-art.md) |
| A title with icon links to Cardano's social channels | [Follow Cardano](./follow-cardano.md) |
| A button or a call-to-action link (primary, secondary, accent, outline, ghost) | [Buttons](./buttons.md), Infima classes such as `button button--primary` |
| A text link with a chevron, such as "See all news" | [Arrow Link](./arrow-link.md) |
| A state, a vote, or a governance role with a colored dot | [Status Pill](./status-pill.md) |
| A category or filter label | [Tag](./tag.md) |
| A feature, social, navbar, or app icon from the icon library | [Feature Icon](./feature-icon.md) |
| A brand-blue band that links the steps of a guided path | [Paths Band](./paths-band.md) |
| A closing callout that invites readers to fix the page on GitHub | [Edit On GitHub Callout](./edit-on-github-callout.md) |
| A row of link cards to related pages at the end of a page | [Link Card Row](./link-card-row.md) |
| A logo or avatar next to a name, with letters when the image is missing | [Logo Tile](./logo-tile.md) |

### Interaction

| I need | Use |
|---|---|
| Tabs that switch between panels, as pills or in a layout of your own | [Tabs](./tabs.md) |
| An FAQ or other expandable questions | [FAQ Section](../faq-component.md) for an FAQ block with a large "FAQ" title, [Accordion](./accordion.md) under a heading of your own |
| A dialog opened from a button | [Modal](./modal.md) |
| A copy button that says "Copied" for a moment | The `useCopyToClipboard` hook from `src/utils/useCopyToClipboard.js`, `copyText` for a plain copy, or `shareOrCopy` for a share button that copies where the browser cannot share |
| An image that shows something else when it fails to load, including images that failed before the page hydrated | The `useImageFallback` hook from `src/utils/useImageFallback.js`, or [Logo Tile](./logo-tile.md) for a logo with letters as fallback |
| A deep link such as `#faq-lose-ada` that opens or scrolls to something, on load and when the hash changes | The `useHashTarget` hook from `src/utils/useHashTarget.js`, or `useHashTab` for [Tabs](./tabs.md) |
| A contact or sign-up form managed in HubSpot | [HubSpot Form](./hubspot-form.md) |
| A link that reopens the cookie banner | Link to `#cookie-settings`. The banner itself is [Cookie Consent](./cookie-consent.md), already on every page |
| A newsletter sign-up band above the footer | [Subscribe](./subscribe.md) |
| A horizontal row of cards with scroll arrows | [Horizontal Scroller](./horizontal-scroller.md) |
| Previous and next buttons to step through epochs | [Insights Epoch Nav](./insights-epoch-nav.md) |
| A round previous or next arrow for a carousel or pager | [Arrow Button](./arrow-button.md) |
| A search box that filters a list on the page, with an optional sort button | [Search Field](./search-field.md) |
| A slider that selects a range of epochs and remembers it | [Epoch Range Slider](./epoch-range-slider.md) |
| Two glossary terms from a category | [Term Explainer](./term-explainer.md) |

### Topic widgets

| I need | Use |
|---|---|
| App cards, rows, grids, lists, or icons | [App Tile](./app-tile.md), [App Row](./app-row.md), [App Grid](./app-grid.md), [App List](./app-list.md), [App Icon](./app-icon.md) |
| A wallet picker, network warning, or transaction status | [Wallet Delegation](./wallet-delegation.md) |
| A quiz, its teaser card, modal, or share badge | [Quiz](./quiz.md), [Quiz Card](./quiz-card.md), [Quiz Modal](./quiz-modal.md), [Quiz Share](./quiz-share.md) |
| A layer 2 project card | [Layer 2 Card](./layer-2-card.md) |
| Funding program cards and stats | [Funding Programs](./funding-programs.md) |
| Treasury charts and figures | [Treasury Sections](./treasury-sections.md) |

## Nothing fits?

1. Check whether an existing component can take an additive prop that covers your case.
2. If you need a page-specific tool or deliberate art direction, put it in `src/components/<PageName>/` and explain in the pull request why nothing above fits.
3. If you need a new shared component, ask in the issue or pull request first. It goes in `src/components/Layout/` with JSDoc for its props, a doc page in this folder, and a row in the table above. Start the doc page from `docs/get-involved/components/_template.md`.
