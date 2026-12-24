import React, {useEffect, useRef} from 'react';
import PrimaryMenu from '@theme-original/Navbar/MobileSidebar/PrimaryMenu';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

/*
 * Mobile menu (Figma "Mobile / Navbar", State=Open): the navbar items as
 * accordion sections (mega menus render through
 * src/theme/NavbarItem/DropdownNavbarItem), the locale picker, and the icon
 * buttons with the color mode toggle as the last row (custom-iconLinks).
 *
 * The menu opens below the bar, which stays visible with its close toggle
 * (src/css/navbar.css). While it is open, this wrapper measures where the bar
 * ends (the announcement bar may sit above it) and closes the menu on Escape.
 */
function useMenuBehavior(menuRef) {
  const {shown, toggle} = useNavbarMobileSidebar();
  useEffect(() => {
    const navbar = menuRef.current?.closest('.navbar');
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
        navbar.querySelector('.navbar__toggle')?.focus();
      }
    };
    place();
    window.addEventListener('resize', place);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', place);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [shown, toggle, menuRef]);
}

export default function PrimaryMenuWrapper(props) {
  const menuRef = useRef(null);
  useMenuBehavior(menuRef);
  return (
    <div ref={menuRef} className={styles.menu}>
      <PrimaryMenu {...props} />
    </div>
  );
}
