import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import {
  useThemeConfig,
  ErrorCauseBoundary,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import {
  splitNavbarItems,
  useNavbarMobileSidebar,
} from '@docusaurus/theme-common/internal';
import NavbarItem from '@theme/NavbarItem';
import SearchBar from '@theme/SearchBar';
import Logo from '@theme/Logo';
import {NavIconButtons, MobileMenuToggle} from './NavActions';
import styles from './styles.module.css';

/*
 * Navbar content, ejected from @docusaurus/theme-classic to follow the Figma
 * "Navbar" (desktop, 85px) and "Mobile / Navbar" (390px) sets:
 *   logo | menus (left items) | icon buttons, search, right items (locale)
 * Below 997px the bar shows logo, search, and the menu toggle; the menus,
 * icon buttons, and locale move into the mobile menu (src/theme/Navbar/
 * MobileSidebar/PrimaryMenu). Styles: ./styles.module.css. Documentation:
 * docs/get-involved/components/navbar.md
 */

function NavbarItems({items}) {
  return (
    <>
      {items.map((item, i) => (
        <ErrorCauseBoundary
          key={i}
          onError={(error) =>
            new Error(
              `A theme navbar item failed to render.
Please double-check the following navbar item (themeConfig.navbar.items) of your Docusaurus config:
${JSON.stringify(item, null, 2)}`,
              {cause: error},
            )
          }>
          <NavbarItem {...item} />
        </ErrorCauseBoundary>
      ))}
    </>
  );
}

/**
 * While the mobile menu is open: pin it under the bar (the announcement bar
 * may sit above the navbar, so the offset is measured), and close it on
 * Escape.
 */
function useMobileMenuBehavior(innerRef) {
  const mobileSidebar = useNavbarMobileSidebar();
  const {shown, toggle} = mobileSidebar;
  useEffect(() => {
    const navbar = innerRef.current?.closest('.navbar');
    if (!shown || !navbar) {
      return undefined;
    }
    const place = () => {
      const bottom = Math.max(0, navbar.getBoundingClientRect().bottom);
      navbar.style.setProperty('--nav-menu-top', `${bottom}px`);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        toggle();
      }
    };
    place();
    window.addEventListener('resize', place);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', place);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [shown, toggle, innerRef]);
}

export default function NavbarContent() {
  const innerRef = useRef(null);
  const items = useThemeConfig().navbar.items;
  const [leftItems, rightItems] = splitNavbarItems(items);
  const searchBarItem = items.find((item) => item.type === 'search');
  useMobileMenuBehavior(innerRef);

  return (
    <div ref={innerRef} className={clsx('navbar__inner', styles.inner)}>
      <div
        className={clsx(
          ThemeClassNames.layout.navbar.containerLeft,
          'navbar__items',
          styles.brandArea,
        )}>
        <Logo
          className={clsx('navbar__brand', styles.brand)}
          imageClassName={clsx('navbar__logo', styles.logo)}
          titleClassName="navbar__title text--truncate"
        />
      </div>

      <ul className={styles.menus}>
        <NavbarItems items={leftItems} />
      </ul>

      <div
        className={clsx(
          ThemeClassNames.layout.navbar.containerRight,
          'navbar__items navbar__items--right',
          styles.actions,
        )}>
        <NavIconButtons className={styles.desktopOnly} />
        {!searchBarItem && (
          <div className={styles.search}>
            <SearchBar />
          </div>
        )}
        <NavbarItems items={rightItems} />
        <MobileMenuToggle />
      </div>
    </div>
  );
}
