import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useColorMode, useThemeConfig} from '@docusaurus/theme-common';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import ColorModeToggle from '@theme/ColorModeToggle';
import {navbarIconLinks} from '@site/src/data/navbar';
import styles from './styles.module.css';

/*
 * Icon buttons and search controls shared by the desktop navbar and the
 * mobile menu (Figma "Button / Icon", "Component 24/Search", and the search
 * field of "Mobile / Navbar").
 */

/** Square icon link (Figma "Button / Icon"). */
function IconLink({icon, label, to, href}) {
  const text = translate({id: `navbar.iconLink.${icon}`, message: label});
  return (
    <Link
      className={clsx(styles.iconButton, styles[`icon_${icon}`])}
      to={to}
      href={href}
      aria-label={text}
      title={text}
    />
  );
}

/**
 * The icon links from src/data/navbar.js (GitHub, Discord) followed by the
 * color mode toggle.
 * @param {object} props
 * @param {string} [props.className] Extra class on the wrapper.
 */
export function NavIconButtons({className}) {
  const {disableSwitch, respectPrefersColorScheme} = useThemeConfig().colorMode;
  const {colorModeChoice, setColorMode} = useColorMode();
  return (
    <div className={clsx(styles.iconButtons, className)}>
      {navbarIconLinks.map((link) => (
        <IconLink key={link.icon} {...link} />
      ))}
      {!disableSwitch && (
        <ColorModeToggle
          className={styles.themeToggle}
          buttonClassName={clsx(styles.iconButton, styles.themeButton)}
          respectPrefersColorScheme={respectPrefersColorScheme}
          value={colorModeChoice}
          onChange={setColorMode}
        />
      )}
    </div>
  );
}

/** Menu / close toggle of the mobile bar (Figma Mobile / Navbar, Menu and Close). */
export function MobileMenuToggle() {
  const mobileSidebar = useNavbarMobileSidebar();
  if (mobileSidebar.disabled) {
    return null;
  }
  const label = mobileSidebar.shown
    ? translate({
        id: 'theme.docs.sidebar.closeSidebarButtonAriaLabel',
        message: 'Close navigation bar',
        description: 'The ARIA label for close button of mobile sidebar',
      })
    : translate({
        id: 'theme.docs.sidebar.toggleSidebarButtonAriaLabel',
        message: 'Toggle navigation bar',
        description: 'The ARIA label for hamburger menu button of mobile navigation',
      });
  return (
    <button
      type="button"
      className={clsx(styles.menuToggle, mobileSidebar.shown && styles.menuToggleOpen)}
      aria-label={label}
      aria-expanded={mobileSidebar.shown}
      onClick={mobileSidebar.toggle}
    />
  );
}

/**
 * Search field at the bottom of the mobile menu. Submits to the full search
 * page (themeConfig.algolia.searchPagePath).
 */
export function MobileSearchField() {
  const history = useHistory();
  const mobileSidebar = useNavbarMobileSidebar();
  const searchPage = useBaseUrl('/search');
  const [query, setQuery] = useState('');
  const label = translate({id: 'theme.SearchBar.label', message: 'Search'});
  return (
    <form
      role="search"
      className={styles.searchField}
      action={searchPage}
      onSubmit={(event) => {
        event.preventDefault();
        history.push(`${searchPage}?q=${encodeURIComponent(query.trim())}`);
        mobileSidebar.toggle();
      }}>
      <span className={styles.searchFieldIcon} aria-hidden="true" />
      <input
        type="search"
        name="q"
        className={styles.searchFieldInput}
        placeholder={label}
        aria-label={label}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
    </form>
  );
}
