---
title: Navbar
description: The global cardano.org navigation bar and its mega menus, the stock Docusaurus navbar laid out in CSS, with menus, promo tiles, and icon links from src/data/navbar.js.
---

## Navbar

The navbar appears at the top of every page. On desktop it shows the Cardano logo, the menu labels (Learn, Use, Build, Participate, Solutions), round icon buttons for GitHub, Discord, and the color mode, a search pill, and the language picker. A menu label opens a mega menu panel. The panel holds a promo tile with an image, title, text, and button, plus columns of links. Each link has a feature icon, a title, and a short description.

Between `997px` and `1439px` the bar makes room for the menu labels step by step, so long translations (German, Spanish, Vietnamese) never run into the buttons on the right. Each step applies at its width and below:

| Width | Change |
|-------|--------|
| `1439px` | The search pill narrows to `150px`. |
| `1366px` | The gaps between menu labels and between the right-hand buttons tighten. |
| `1259px` | The search pill becomes a round icon button. |
| `1180px` | The padding around the menu labels narrows. |
| `1049px` | The GitHub and Discord buttons leave the bar. They are in the footer, and in the mobile menu below `997px`. The color mode toggle stays. |

The steps were measured so the longest locale keeps at least `25px` between the menus and the right group. After a menu label is added or renamed, check the bar at `1050px`, `1260px`, `1367px`, and `1440px` in German and Vietnamese, the longest locales, on a production build (`yarn build` and `yarn serve`): the development server measures a few pixels differently.

At `996px` and below, the bar shows only the logo, a search icon, and a menu icon. The menu icon opens a full-screen menu below the bar. Each menu is a section that opens like an accordion. Below the sections are the language picker and, at the bottom, the icon buttons with the color mode toggle.

The navbar is the stock Docusaurus navbar: `Navbar/Content` is not swizzled, so Docusaurus updates reach it unchanged. Pages do not import it. `src/css/navbar.css` lays it out (logo, menus, right group, and on small screens the toggle at the right end) and styles the logo, the icon buttons, the search pill, and the menu toggle. A few theme components are wrapped, not ejected, in `src/theme`:

- `src/theme/NavbarItem/DropdownNavbarItem`: the desktop mega menus and the mobile menu sections.
- `src/theme/NavbarItem/ComponentTypes.js`: adds the navbar item type `custom-iconLinks` (`src/theme/NavbarItem/IconLinksNavbarItem`), the GitHub and Discord icon buttons.
- `src/theme/Navbar/ColorModeToggle`: adds the `navbar-color-mode` class to the stock color mode toggle, so it gets the icon button look.
- `src/theme/Navbar/MobileSidebar/PrimaryMenu`: places the mobile menu below the bar and closes it on Escape.

## When to use

- You never place the navbar yourself. To change a menu, a link, a promo tile, or an icon link, edit `src/data/navbar.js`.
- The logo, the search item, the language picker, and the icon links item are set in the `navbar` block of `docusaurus.config.js`. The bar shows the icon buttons and the color mode toggle before the search and the language picker, whatever their order there; the order there is the order of the mobile menu.

## Configuration

Each menu is defined once in `src/data/navbar.js` with `megaMenu()`. The desktop panel and the mobile menu section both render from that definition.

```js
megaMenu({
  label: 'Use',
  featured: {
    title: 'Cardano Apps',
    description: 'Explore curated applications built on Cardano.',
    image: '/img/nav/use.webp',
    to: '/apps',
    cta: 'Explore apps',
    placement: 'start',
    icon: 'build',
  },
  columns: [
    {
      title: 'Get set up',
      items: [
        {to: '/wallets', label: 'Find a Wallet', description: 'Find the right wallet for you', icon: 'wallet'},
        {to: '/where-to-get-ada', label: 'Where to get ada?', description: 'Obtain ada to use Cardano', icon: 'exchange'},
      ],
    },
  ],
}),
```

| Setting | Description |
|------|-------------|
| `label` | The menu label in the bar and the section title in the mobile menu. |
| `columns` | Link columns. Each has a `title` (shown in capitals above the links) and `items`. Use two or three columns per menu. |
| Column item | `label`, `description`, `icon`, and `to` (internal) or `href` (external). Keep the description to one short line. |
| `featured` | The promo tile. Leave it out for a menu without one. |
| `featured.title`, `description`, `cta` | The tile's title, text, and button label. |
| `featured.image` | The tile's background image, under `static/img/nav/`. The bottom of the image is covered by a dark gradient behind the text, so pick an image whose subject sits in the upper half. |
| `featured.to` or `featured.href` | Where the tile links to. |
| `featured.placement` | `'start'` puts the tile before the columns, `'end'` after them. In the mobile menu the tile is a row at the same end of the section. |
| `featured.ratio` | `'4:5'` for a tall tile or `'1:1'` for a square one. Defaults to `'4:5'` at the start and `'1:1'` at the end. |
| `featured.icon` | The icon of the tile's row in the mobile menu. |

`icon` is a name from the feature icon set: `block`, `build`, `code`, `doc`, `eth`, `exchange`, `eye`, `gear`, `link`, `list`, `money`, `overview`, `profile`, `sun`, `talent`, or `wallet`. The files are `static/img/web2026/icons/feature/<name>-light.svg` and `<name>-dark.svg`, see [Feature Icon](./feature-icon.md).

The round icon buttons next to the search come from `navbarIconLinks` at the end of the same file:

```js
const navbarIconLinks = [
  {icon: 'github', label: 'cardano.org on GitHub', href: 'https://github.com/cardano-foundation/cardano-org'},
  {icon: 'discord', label: 'Cardano on Discord', to: '/community/#discord'},
];
```

`icon` is `github` or `discord`, drawn from `static/img/web2026/nav/<icon>.svg`. `label` is the accessible name and tooltip; it is not shown. To add another icon, add its single-color SVG to `static/img/web2026/nav/` and a `.navbar-icon-button--<name>` rule to `src/css/navbar.css`. The color mode button always follows the icon links.

The logo is set in `docusaurus.config.js`, `navbar.logo`, with `src` for light mode and `srcDark` for dark mode.

Without a live preview: the navbar is at the top of this page.

## Accessibility

- Each menu label is a `button` with `aria-expanded` and `aria-controls`. It opens on click, on Enter or Space, and on mouse hover after a short delay.
- Escape closes an open menu and returns focus to its label. The menu also closes when focus or a click moves outside it.
- In the mobile menu each section title is a `button` with `aria-expanded`. Escape closes the mobile menu.
- The menu toggle is the stock Docusaurus button, named "Toggle navigation bar", with `aria-expanded`. The icon buttons are links or buttons with an accessible name. All icons are decorative.
- Search is the stock DocSearch button, in the bar at every width.
- Focus uses the site focus ring. The panel fade and the chevron turn stop with reduced motion.

## Translation

- The component translates menu labels, column titles, link labels and descriptions, and promo tile texts. The ids are keyed by the English text: `navbar.mega.label.<label>`, `navbar.mega.column.<title>`, `navbar.mega.description.<label>`, `navbar.mega.featured.title.<title>`, `navbar.mega.featured.description.<title>`, and `navbar.mega.featured.cta.<title>`. Changing an English string creates a new id, so the translations need updating.
- The icon link labels use `navbar.iconLink.<icon>`.
- The menu toggle, the color mode toggle, and the search button use the Docusaurus theme strings.

## Styling

- Styles live in `src/css/navbar.css` (bar, icon buttons, search, menu toggle), `src/theme/NavbarItem/DropdownNavbarItem/styles.module.css` (mega menus and mobile sections), and `src/theme/Navbar/MobileSidebar/PrimaryMenu/styles.module.css` (mobile menu list). `src/css/navbar.css` reaches the navbar only through public class names (Infima's, the theme's layout classes, DocSearch's button parts, and the classes the items carry) and uses no `!important`. The search pill takes its colors from the DocSearch variables.
- They use the semantic tokens (`--site-surface-page`, `--site-surface-card`, `--site-text-primary`, `--site-text-secondary`, `--site-border`, `--site-tint-weak`, `--site-tint-strong`), so the navbar follows light and dark mode. The promo tile sits on `--site-surface-inverse` in both modes.
- The monochrome icons (GitHub, Discord, moon, sun, chevrons, search, menu) are CSS masks filled with the text color. The feature icons have a light and a dark file, and CSS shows the one for the current mode.
- The panel is centered under its label and shifted to stay inside the viewport. Below `1100px` a menu with three columns hides its promo tile.
- The promo button keeps its label on one line when it fits. Its side padding shrinks from `24px` to `8px` first, and a longer label, such as most translations of "Explore AI on Cardano", wraps to two lines inside the pill.

## Related components

- [Footer](./footer.md): the other global theme component, configured in `docusaurus.config.js`.
- [Feature Icon](./feature-icon.md): the icon set used for the menu links.
