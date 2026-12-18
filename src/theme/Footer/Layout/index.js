import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {translate} from '@docusaurus/Translate';
import BrandCircles from '../BrandCircles';
import styles from '../styles.module.css';

/**
 * Footer frame: brand block (logo, description, social row) on the left, link
 * columns on the right, a legal bar, and the brand circles band at the bottom.
 * Below 996px everything stacks and the link columns become accordions.
 */
export default function FooterLayout({logo, social, links, legal, copyright}) {
  const noise = useBaseUrl('/img/web2026/footer/noise.png');
  const chevron = useBaseUrl('/img/web2026/footer/chevron-down.svg');
  return (
    <footer
      className={clsx(ThemeClassNames.layout.footer.container, 'web2026', styles.footer)}
      style={{
        '--footer-noise': `url(${noise})`,
        '--footer-chevron': `url(${chevron})`,
      }}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <div className={styles.intro}>
            {logo}
            <p className={styles.description}>
              {translate({
                id: 'theme.footer.description',
                message:
                  'Cardano is a public, permissionless proof-of-stake blockchain built on peer-reviewed research and robust open-source engineering. Independent operators secure the network. Backed by industry leaders, builders, partners, educators, and governance experts, Cardano delivers efficiency and transparency.',
              })}
            </p>
          </div>
          {social}
        </div>
        {links}
      </div>
      <div className={styles.bottom}>
        {legal}
        {copyright}
      </div>
      <BrandCircles />
    </footer>
  );
}
