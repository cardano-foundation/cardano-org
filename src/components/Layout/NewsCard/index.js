import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import { getHeading } from "@site/src/utils/heading";
import styles from "./styles.module.css";

/**
 * News or event teaser, linked as a whole. "article" is a vertical card with
 * the image on top, a source and date line, title, excerpt, and tag pills.
 * "row" is a full-width row with a meta column, the text, and the image on the
 * right, for listings. Below 996px both become a stacked mobile card, with the
 * category in the meta line instead of the tag pills.
 *
 * @param {object} props
 * @param {string} props.to Link target.
 * @param {React.ReactNode} props.title Headline.
 * @param {string} [props.image] Image path or URL. Resolved with the base URL.
 * @param {string} [props.imageAlt=""] Alt text. Leave empty when the image only decorates the headline.
 * @param {React.ReactNode} [props.excerpt] One or two sentences below the title.
 * @param {React.ReactNode} [props.source] Publisher or author, for example "Cardano Foundation".
 * @param {React.ReactNode} [props.date] Formatted date.
 * @param {React.ReactNode} [props.category] Main category, shown in the meta line on the row layout and on phones.
 * @param {React.ReactNode[]} [props.tags] Tag labels, shown as pills on the desktop article card. One or two read best.
 * @param {string} [props.layout="article"] "article" or "row".
 * @param {number} [props.headingLevel=3] Heading level of the title, 1 to 6. The look stays the same.
 * @param {string} [props.className] Extra class on the card.
 */
export default function NewsCard({
  to,
  title,
  image,
  imageAlt = "",
  excerpt,
  source,
  date,
  category,
  tags = [],
  layout = "article",
  headingLevel = 3,
  className,
}) {
  const { withBaseUrl } = useBaseUrlUtils();
  const { Tag } = getHeading(headingLevel, 3);
  const isRow = layout === "row";

  // Each separator belongs to the item after it, so a line break never
  // leaves a rule or bullet at the end of a line. The CSS hides the one that
  // would start a line (see "Meta line" in styles.module.css).
  const meta = (
    <div className={styles.meta}>
      <div className={styles.metaLine}>
        {source && <span className={clsx(styles.metaItem, styles.source)}>{source}</span>}
        {date && (
          <span className={styles.metaItem}>
            {source && <span className={styles.rule} aria-hidden="true" />}
            <span className={styles.date}>{date}</span>
          </span>
        )}
        {category && (
          <span className={clsx(styles.metaItem, styles.categoryItem)}>
            {(source || date) && <span className={styles.bullet} aria-hidden="true" />}
            <span className={styles.category}>{category}</span>
          </span>
        )}
      </div>
    </div>
  );

  return (
    <Link to={to} className={clsx(styles.card, isRow ? styles.row : styles.article, className)}>
      {isRow && meta}
      {image && (
        <span className={styles.imageFrame}>
          <img className={styles.image} src={withBaseUrl(image)} alt={imageAlt} loading="lazy" decoding="async" />
        </span>
      )}
      <div className={styles.content}>
        {!isRow && meta}
        <Tag className={styles.title}>{title}</Tag>
        {excerpt && <p className={styles.excerpt}>{excerpt}</p>}
        {!isRow && tags.length > 0 && (
          <div className={styles.tags}>
            <span className={styles.tagsLabel}>{translate({ id: "newsCard.tags", message: "Tags" })}</span>
            {tags.map((tag, index) => (
              <span key={index} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
