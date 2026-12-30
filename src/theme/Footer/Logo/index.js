import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../styles.module.css';

/**
 * Cardano logo from themeConfig.footer.logo. The single-color SVG is drawn as
 * a mask filled with the primary text color, so it is Obsidian in light mode
 * and Clarity in dark mode (Figma Logo, Color=Mono, Theme=Light/Dark).
 */
export default function FooterLogo({logo}) {
  const src = useBaseUrl(logo.src);
  const image = (
    <span
      role="img"
      aria-label={logo.alt}
      className={clsx(styles.logo, logo.className)}
      style={{'--footer-logo': `url(${src})`, ...logo.style}}
    />
  );
  return logo.href ? (
    <Link to={logo.href} className={styles.logoLink} target={logo.target}>
      {image}
    </Link>
  ) : (
    image
  );
}
