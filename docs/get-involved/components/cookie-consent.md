---
title: Cookie Consent
description: The site-wide cookie banner on cardano.org that asks visitors before Google Analytics loads, and how it connects to the analytics plugin.
---

## CookieConsent

The cookie banner. It sits at the bottom of the viewport with two paragraphs, a link to the privacy policy, and two buttons of equal weight, Accept all cookies and Reject non-essential cookies. The copy matches the cookie banner on cardanofoundation.org. Until the visitor accepts, Google Analytics is not loaded: no request goes to Google and no cookie is set.

The banner is mounted once in `src/theme/Root.js` and appears on every page. Pages do not import it.

## When to use

- You do not add it to a page. It is already on every page.
- To let a visitor change their choice, link to `#cookie-settings`, as the footer's Cookie Settings link does. The banner opens on any page whose URL hash is `#cookie-settings`.
- For a dialog that a button opens, use [Modal](./modal.md).

## Basic Usage

The banner is already mounted. To open it from a page or a doc:

```jsx
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';

<Link to="#cookie-settings">
  <Translate id="myPage.cookieSettings">Change your cookie settings</Translate>
</Link>
```

## Props

The component takes no props.

## Live Preview

There is no live preview, because the banner is site-wide. Open it on this page with the [cookie settings link](#cookie-settings).

## How consent reaches analytics

- `plugins/gtag-consent` replaces the `gtag` option of preset-classic. Its head script sets a Consent Mode default of "denied" and defines `window.cardanoAnalytics.load()`. When the stored choice is "granted", it calls `load()` before the page renders, so returning visitors are counted from their first page view.
- `src/utils/cookieConsent.js` stores the choice in `localStorage` under `cardano-org-cookie-consent`, with the value `granted` or `denied`. `saveConsent('granted')` loads analytics on the spot. `saveConsent('denied')` after an earlier grant stops collection and deletes the `_ga` cookies.
- Analytics only loads in production builds. In `yarn start` the banner works, but nothing is sent.
- Do not set `gtag` in the preset options again. The preset would then load Google Analytics before the visitor chooses.

## Accessibility

- The banner is a `<section>` with the accessible name "Cookie consent". It has no visible heading, like the banner on cardanofoundation.org. It is not modal: it traps no focus and the page stays usable behind it.
- On a first visit focus stays where it is. When the banner is opened from a `#cookie-settings` link, focus moves to it.
- Both buttons are native `<button>` elements with the global focus ring.

## Translation

- The component translates its own strings, with the IDs `cookieConsent.label`, `cookieConsent.body`, `cookieConsent.privacyLink`, `cookieConsent.decline`, `cookieConsent.accept`, and `cookieConsent.reject`.
- The footer link label comes from the footer config and is translated in `docusaurus-theme-classic/footer.json`.

## Styling

- Styles live in `src/components/CookieConsent/styles.module.css` and use the spacing, radius, and shadow tokens with the Infima surface and font colors, so dark mode follows the theme.
- It sits at `z-index: 9000`, above the navbar and below the [Modal](./modal.md) overlay.
- The text sits above the buttons, which are right-aligned. Below 768px the buttons stack and take the full width.

## Related components

- [Modal](./modal.md): a dialog opened from a button.
