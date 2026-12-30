---
title: Status Pill
description: Show a state, a vote, or a governance role as a small pill with a colored dot using the StatusPill component on cardano.org.
---

import StatusPill from '@site/src/components/Layout/StatusPill';

## StatusPill

A compact pill on the page surface with a hairline border and a leading dot, for states such as "Open" or "Live on mainnet", for votes, and for governance roles. The `tone` picks the dot color from the status, vote, and role tokens; the label stays in the text color for contrast. It implements the Figma "Tag / Status", "Tag / Vote", and "Tag / Role" components. Used by the program cards and dialog on the [grants and funding page](/grants-funding).

## When to use

- A lifecycle or availability state, such as "Open", "Recurring", or "Live on mainnet".
- A vote (Yes, No, Abstain) or a governance role (DRep, Constitutional Committee, stake pool, funding).
- For a category or a filter without meaning in color, use [Tag](./tag.md).

## Basic Usage

```jsx
import StatusPill from '@site/src/components/Layout/StatusPill';
import { translate } from '@docusaurus/Translate';

<StatusPill
  tone="success"
  label={translate({ id: 'myPage.status.live', message: 'Live on mainnet' })}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | - | Visible text. Pass a translated string. |
| `tone` | `string` | `'neutral'` | Dot color, see the tables below. Unknown values fall back to neutral. |
| `className` | `string` | - | Extra class for layout tweaks, for example margins. |

## Tones

Status:

| Tone | Token | Typical use |
|------|-------|-------------|
| `info` | `--site-info` | Work in progress, informational states. |
| `success` | `--site-success` | Live, open, enacted. |
| `warning` | `--site-warning` | Upcoming deadlines, pending decisions. |
| `danger` | `--site-danger` | Failed, expired, rejected. |
| `neutral` | `--ifm-color-emphasis-500` | Planned, closed, or unknown. |

Vote and governance role:

| Tone | Token |
|------|-------|
| `yes` | `--site-vote-yes` |
| `no` | `--site-vote-no` |
| `abstain` | `--site-vote-abstain` |
| `drep` | `--site-role-drep` |
| `committee` | `--site-role-committee` |
| `pool` | `--site-role-pool` |
| `funding` | `--site-role-funding` |

All tokens have a dark-mode value, so the pill follows the theme without extra CSS.

## Live Preview

<div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
  <StatusPill tone="info" label="In development" />
  <StatusPill tone="success" label="Live on mainnet" />
  <StatusPill tone="warning" label="Open until Sep 30" />
  <StatusPill tone="danger" label="Expired" />
  <StatusPill tone="neutral" label="Planned" />
</div>

<div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem'}}>
  <StatusPill tone="yes" label="Yes" />
  <StatusPill tone="no" label="No" />
  <StatusPill tone="abstain" label="Abstain" />
  <StatusPill tone="drep" label="DRep" />
  <StatusPill tone="committee" label="Committee" />
  <StatusPill tone="pool" label="Pool" />
  <StatusPill tone="funding" label="Funding" />
</div>

## Accessibility

- The dot is decorative (`aria-hidden`); the label must say the state in words, because color alone does not.
- The label uses `--site-text-primary` on the page surface, so it meets contrast in both themes.

## Translation

The consumer passes `label` already translated.

## Styling

- The pill reads `--pill-dot` for the dot color; the tone classes set it.
- `className` is for spacing. A page can shrink the pill with a more specific selector, as the funding program cards do.

## Related components

- [Tag](./tag.md): categories and filters without a dot.
