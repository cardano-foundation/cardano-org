import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import LinkItem from '../LinkItem';
import styles from '../styles.module.css';

// Figma "Icon / Social", Theme=Dark set. X, LinkedIn, and Telegram SVGs carry
// their own ring; Facebook and Reddit are glyphs inside a CSS ring.
const ICONS = {
  x: {src: '/img/web2026/footer/social-x.svg'},
  facebook: {src: '/img/web2026/footer/social-facebook.svg', ring: true},
  linkedin: {src: '/img/web2026/footer/social-linkedin.svg'},
  telegram: {src: '/img/web2026/footer/social-telegram.svg'},
  reddit: {src: '/img/web2026/footer/social-reddit.svg', ring: true},
};

function SocialIcon({icon}) {
  const {src, ring} = ICONS[icon] ?? {};
  const url = useBaseUrl(src);
  if (!src) {
    return null;
  }
  return (
    <span className={clsx(styles.socialIcon, ring && styles.socialRing)} aria-hidden="true">
      <span
        className={clsx(styles.socialGlyph, styles[`socialGlyph_${icon}`])}
        style={{'--footer-icon': `url(${url})`}}
      />
    </span>
  );
}

/**
 * "Follow Us & Get Involved" row: the footer column with className
 * "footer-social". Each item needs `href`, `label` (the accessible name), and
 * `icon` (x, facebook, linkedin, telegram, or reddit).
 */
export default function FooterSocial({column}) {
  return (
    <div className={styles.social}>
      <p className={styles.socialTitle}>{column.title}</p>
      <ul className={styles.socialList}>
        {column.items.map((item) => (
          <li key={item.href ?? item.to}>
            <LinkItem item={item} className={styles.socialLink}>
              <SocialIcon icon={item.icon} />
              <span className={styles.srOnly}>{item.label}</span>
            </LinkItem>
          </li>
        ))}
      </ul>
    </div>
  );
}
