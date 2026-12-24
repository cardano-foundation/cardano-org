---
title: Subscribe
description: Newsletter sign-up band with a title, an email field, and a Subscribe button, using the Subscribe component on cardano.org. It sits directly above the footer.
---

import Subscribe from '@site/src/components/Layout/Subscribe';

## Subscribe

`Subscribe` renders the newsletter band from the Cardano Web 2026 design: a large title and a short text on the left, an "Email address" field with a Subscribe button and a small note on the right, and a hairline below. Below `996px` everything stacks and the button spans the full width. The band uses the page surface, so it blends into the footer that follows it.

Submitting the band opens `/newsletter`, where the Community Digest form (a Mautic form) is prefilled with the address, and the reader confirms consent and subscribes in that form. The address is passed in the router state (`subscribeEmail`), never in the URL, because analytics records the page URL. The band does not send anything to Mautic itself: the Community Digest form needs a consent checkbox and reCAPTCHA, which only the embedded form provides. Without JavaScript the band still opens `/newsletter`, without the address.

## When to use

- At the end of a page, directly above the footer, in the same theme as the footer.
- Use it at most once per page.
- To embed the full sign-up form with its consent checkbox instead, use `MauticForm` (`src/components/MauticForm`), as `/newsletter` does.
- For links to Cardano's social channels, use [Follow Cardano](./follow-cardano.md).

## Basic Usage

```jsx
import Subscribe from '@site/src/components/Layout/Subscribe';

<Subscribe />
```

With your own copy:

```jsx
import Subscribe from '@site/src/components/Layout/Subscribe';
import { translate } from '@docusaurus/Translate';

<Subscribe
  title={translate({ id: 'myPage.subscribe.title', message: 'Stay close to Cardano.' })}
  description={translate({ id: 'myPage.subscribe.description', message: 'News, events and ways to get involved, straight to your inbox.' })}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | "Sign up for Cardano updates" | Heading text. |
| `description` | `string` | "News, events, and opportunities delivered twice a month to your inbox." | Text below the title. |
| `note` | `ReactNode` | "Unsubscribe any time. Read the privacy policy." | Small print below the form. The default links to the privacy policy. |
| `headingLevel` | `number` | `2` | Heading level of the title, 1 to 6. The look (Headline 1) stays the same. |
| `className` | `string` | - | Extra class on the outer `section`. |

## Live Preview

<div className="component-demo">

<Subscribe headingLevel={3} />

</div>

## Accessibility

- The title is an `h2` by default. Pass `headingLevel` to fit the page outline; the look does not change.
- The email field has a visible `label` tied to it, `type="email"`, `autocomplete="email"`, and `required`, so the browser validates the address before the form submits.
- The button is a real `button type="submit"`, so Enter in the field submits. Focus uses the global `:focus-visible` ring.
- On screens up to `996px` the field uses a 16px font, so iOS Safari does not zoom in on focus.

## Translation

- `title`, `description`, and `note` are passed in already translated. Without them the component uses its own defaults.
- The component translates these strings itself: `subscribe.title`, `subscribe.description`, `subscribe.note`, `subscribe.privacyLink`, `subscribe.label`, `subscribe.placeholder`, and `subscribe.button`.

## Styling

- Colors come from the semantic tokens (`--site-surface-page`, `--site-text-primary`, `--site-text-secondary`, `--site-border`), so the band follows light and dark mode. The button is the shared Accent button (`button button--accent`, see [Buttons](./buttons.md)).
- Pass `className` to adjust spacing around the band.

## Related components

- [Footer](./footer.md): the site footer that follows the band.
- [Follow Cardano](./follow-cardano.md): a title with icon links to Cardano's social channels.
