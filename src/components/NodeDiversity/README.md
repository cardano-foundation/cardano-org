# Node Diversity maintenance guide

This directory contains the page-specific components for the Node Diversity
section at `/node-diversity/`. The section is intentionally broader than this
directory, so review the complete data flow before changing it.

## Where things live

- `src/pages/node-diversity.js` is the landing page.
- `src/pages/node-diversity/` contains the directory, conformance, methodology,
  operator, and app backend routes.
- `src/components/NodeDiversity/` contains the shared shell and page-specific
  interactive components.
- `src/data/nodeDiversitySignals.js` contains verified block-production
  fallbacks and the CIP-0203 registry fallback.
- `src/data/nodeDiversityConformance.js` contains the verified conformance
  fallback.
- `netlify.toml` defines the same-origin, read-only upstream routes used in
  production.

These are page-specific components. They are not general replacements for the
shared components documented in `docs/get-involved/components/`.

## Automatic and reviewed data

Keep these two categories separate:

1. **Automatically refreshed evidence**
   - `ProducerSignals` loads the most recently completed epoch from KleioScan,
     validates totals and implementation IDs, and falls back to the bundled
     verified snapshot when the source is unavailable.
   - `ConformanceResults` loads and normalizes the published conformance
     catalog, with a bundled verified snapshot as its fallback.
2. **Human-reviewed technical comparisons**
   - The operator and app backend comparisons are tied to the releases and
     commits named in their source links.
   - `ReleaseFreshness` may report a newer revision, but it must never rewrite
     a technical claim automatically. Review the newer documentation first,
     then update the claim, source link, reviewed revision, and review date
     together.

Do not describe fallback data as live. Do not describe a newer release as
reviewed merely because GitHub reports that it exists.

## Source and fallback rules

- Prefer the existing same-origin routes over direct browser calls. They avoid
  upstream CORS failures and keep the site's connection policy narrow.
- Keep GitHub routes allowlisted by repository. Do not replace them with an
  open repository proxy.
- Validate external JSON before displaying or storing it.
- A block-production fallback's `total` must equal the sum of its groups.
- Keep fallback dates, epoch labels, counts, examples, and source links aligned.
- Preserve every supported network unless the product scope changes explicitly.
- Treat “not verified” as different from “unsupported.”

## UI and content rules

- Preserve the section's routes, comparison rows, and operator options when
  refactoring presentation code.
- Keep the public title neutral: “Cardano Node Diversity.” Do not add an
  organization prefix or unrelated Cardano application listings.
- The header items are route links styled as tabs, not an in-page tab widget.
  Preserve link semantics and the current URLs.
- Use Docusaurus `Link` for internal routes and ordinary anchors for external
  evidence.
- Make new user-facing text translatable with `Translate` or `translate`.
- Use the cardano.org design tokens and verify both light and dark themes.
- Keep scrollable comparison regions keyboard focusable.
- Do not reintroduce embedded HTML strings or `dangerouslySetInnerHTML`.
- Add comments for decisions and non-obvious constraints, not for code that is
  already self-explanatory.

## Verification

Run these focused checks before the full repository test suite:

```sh
yarn eslint src/components/NodeDiversity src/pages/node-diversity.js src/pages/node-diversity src/data/nodeDiversityConformance.js src/data/nodeDiversitySignals.js
yarn test:docs-style
yarn test:css
yarn test:node-diversity
yarn test:node-diversity-check
yarn test:i18n-dynamic
yarn docusaurus build --locale en
```

After the build, verify every route under `src/pages/node-diversity/` as well as
the `/node-diversity/` landing page.
