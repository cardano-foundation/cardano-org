import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import IconLinksNavbarItem from '@theme/NavbarItem/IconLinksNavbarItem';

/*
 * Navbar item types, with one custom type added to the stock ones:
 *   custom-iconLinks  the GitHub and Discord icon buttons from
 *                     src/data/navbar.js (IconLinksNavbarItem)
 * Documentation: docs/get-involved/components/navbar.md
 */
export default {
  ...ComponentTypes,
  'custom-iconLinks': IconLinksNavbarItem,
};
