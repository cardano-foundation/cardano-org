import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import {navbarIconLinks} from '@site/src/data/navbar';

/*
 * Navbar item type `custom-iconLinks` (see ../ComponentTypes.js): the icon
 * buttons from src/data/navbar.js (Figma "Button / Icon"). On desktop the
 * bar shows them before the color mode toggle. In the mobile menu they form
 * the last row, together with the color mode toggle, which the bar hides on
 * small screens. Styles: src/css/navbar.css.
 */

function IconLink({icon, label, to, href}) {
  const text = translate({id: `navbar.iconLink.${icon}`, message: label});
  return (
    <Link
      className={clsx('navbar-icon-button', `navbar-icon-button--${icon}`)}
      to={to}
      href={href}
      aria-label={text}
      title={text}
    />
  );
}

export default function IconLinksNavbarItem({mobile = false, className}) {
  const links = navbarIconLinks.map((link) => <IconLink key={link.icon} {...link} />);
  if (mobile) {
    return (
      <li className={clsx('menu__list-item', 'navbar-icon-links', 'navbar-icon-links--mobile', className)}>
        {links}
        <NavbarColorModeToggle />
      </li>
    );
  }
  return <div className={clsx('navbar__item', 'navbar-icon-links', className)}>{links}</div>;
}
