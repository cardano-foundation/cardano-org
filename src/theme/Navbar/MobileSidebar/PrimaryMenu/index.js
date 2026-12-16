import React from 'react';
import PrimaryMenu from '@theme-original/Navbar/MobileSidebar/PrimaryMenu';
import {NavIconButtons, MobileSearchField} from '@site/src/theme/Navbar/Content/NavActions';
import styles from './styles.module.css';

/*
 * Mobile menu (Figma "Mobile / Navbar", State=Open): the navbar items as
 * accordion sections (mega menus render through
 * src/theme/NavbarItem/DropdownNavbarItem), then the icon buttons and the
 * search field. The icon buttons are not in the Figma frame; they keep the
 * color mode toggle, GitHub, and Discord reachable on small screens.
 */
export default function PrimaryMenuWrapper(props) {
  return (
    <div className={styles.menu}>
      <PrimaryMenu {...props} />
      <div className={styles.footer}>
        <NavIconButtons className={styles.iconButtons} />
        <MobileSearchField />
      </div>
    </div>
  );
}
