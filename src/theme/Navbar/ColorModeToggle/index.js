import React from 'react';
import clsx from 'clsx';
import NavbarColorModeToggle from '@theme-original/Navbar/ColorModeToggle';

/*
 * Adds the `navbar-color-mode` class, so src/css/navbar.css can draw the
 * toggle as a Figma "Button / Icon" (moon in Light, sun in Dark) and place it
 * after the icon links.
 */
export default function NavbarColorModeToggleWrapper({className, ...props}) {
  return <NavbarColorModeToggle className={clsx('navbar-color-mode', className)} {...props} />;
}
