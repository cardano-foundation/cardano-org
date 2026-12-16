import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { parseMarkdownLikeText } from '@site/src/utils/textUtils';
import styles from './styles.module.css';

/**
 * Stablecoin entry in the Figma Row / Stablecoin layout: logo, name and type
 * tags, the headline and description, a list of facts, and an arrow link.
 * The arrow link covers the whole row. Below 996px it becomes the Mobile /
 * Card / Stablecoin card, which is still a link but shows no arrow.
 *
 * @param {object} props
 * @param {string} props.name Coin name.
 * @param {string} props.logo Logo path.
 * @param {string} [props.accent] Kept for compatibility. The row uses the brand color for every coin.
 * @param {string[]} [props.tags] Type labels, shown as filled pills.
 * @param {string} [props.tagline] Headline next to the logo column.
 * @param {string[]} [props.body] Description paragraphs, with markdown-like links.
 * @param {Array<{label: string, value: React.ReactNode}>} [props.metadata] Facts in the right column.
 * @param {string} [props.href] Target of the arrow link.
 * @param {string} [props.learnMore] Accessible name of the arrow link.
 */
export default function StablecoinCard({
  name,
  logo,
  tags = [],
  tagline,
  body = [],
  metadata = [],
  href,
  learnMore,
}) {
  const logoUrl = useBaseUrl(logo);

  return (
    <article className={styles.row}>
      <div className={styles.identity}>
        <div className={styles.header}>
          <span className={styles.logoWrap} aria-hidden="true">
            <img src={logoUrl} alt="" className={styles.logo} />
          </span>
          <h3 className={styles.name}>{name}</h3>
        </div>
        {tags.length > 0 && (
          <ul className={styles.tags}>
            {tags.map((tag, i) => (
              <li key={i} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.copy}>
        {tagline && <p className={styles.tagline}>{tagline}</p>}
        {body.map((paragraph, i) => (
          <p key={i} className={styles.body}>
            {parseMarkdownLikeText(paragraph)}
          </p>
        ))}
      </div>

      {metadata.length > 0 && (
        <dl className={styles.facts}>
          {metadata.map((item, i) => (
            <div key={i} className={styles.fact}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {href && (
        <Link to={href} className={styles.arrowLink} aria-label={learnMore || name}>
          <span className={styles.arrow} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
