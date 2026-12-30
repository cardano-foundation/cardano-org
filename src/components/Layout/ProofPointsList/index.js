import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";
import { getHeading } from "@site/src/utils/heading";

// Numbered rows separated by hairlines. Two looks from the Cardano Web 2026
// design:
// - variant "default": "What makes Cardano different?" on /what-is-cardano
//   (Figma 1019:33206). Number, icon, title, tagline, and text.
// - variant "inverse": "Why Cardano?" on the homepage (Figma 878:9961), for
//   the obsidian band. Number, large title, text, and an arrow when the row
//   links somewhere.
// rowLayout "columns": "Why Cardano / Row" (Figma 699:3701) on /stablecoins.
// Number above the title on the left, one or more paragraphs on the right;
// on phones the number sits left of the title with the text below.
// With a `title`, the component renders the whole split block: an intro
// column (eyebrow, title, text) on the left and the rows on the right, with
// the button below the intro on desktop and below the rows on phones.
// Without one, the caller renders the section heading, for example through
// TitleWithText, and the list renders on its own.

function ArrowIcon() {
  return (
    <img
      className={styles.arrow}
      src={useBaseUrl("/img/web2026/blocks/arrow-up-right-outline.svg")}
      width="38.9309"
      height="38.9309"
      alt=""
    />
  );
}

/**
 * Numbered rows with icon, title, tagline, and text, optionally with an intro column on the left.
 *
 * @param {object} props
 * @param {Array<{key: string, icon?: React.ReactNode, title: string, tagline?: string, text: string|string[], to?: string}>} props.points Rows to render. `text` takes one paragraph or an array of paragraphs. With `to`, the row links there and shows an arrow.
 * @param {{to: string, label: string}} [props.cta] Optional button. With `title` it sits below the intro at its own width; without, below the rows, full width on phones.
 * @param {string} [props.title] Title of the intro column. With it the block renders as two columns.
 * @param {string} [props.eyebrow] Small all-caps line with a dot above the intro title.
 * @param {string} [props.description] Text below the intro title.
 * @param {number} [props.titleHeadingLevel=2] Heading level of the intro title. The look stays the same.
 * @param {boolean} [props.numbered=true] Shows the 01, 02, ... numbers in front of the rows.
 * @param {string} [props.variant="default"] "default" for the page background, "inverse" for the obsidian band (larger titles, light text, arrows).
 * @param {string} [props.rowLayout="inline"] "inline": number, icon, and copy in one line. "columns": number and Headline 4 title on the left, text on the right (Why Cardano / Row).
 * @param {number} [props.headingLevel] Heading level of each row title, 2 by default or 3 below an intro title. The look stays the same.
 * @param {string} [props.className] Extra class on the section.
 */
export default function ProofPointsList({
  points,
  cta,
  title,
  eyebrow,
  description,
  titleHeadingLevel,
  numbered = true,
  variant = "default",
  rowLayout = "inline",
  headingLevel,
  className,
}) {
  const hasIntro = Boolean(title);
  const { Tag: TitleTag } = getHeading(titleHeadingLevel, 2);
  const { Tag } = getHeading(headingLevel, hasIntro ? 3 : 2);
  const inverse = variant === "inverse";
  const columns = rowLayout === "columns";
  const ctaButton = cta && (
    <Link className={clsx("button button--primary button--lg", styles.ctaButton)} to={cta.to}>
      {cta.label}
    </Link>
  );

  const list = (
    <ul className={styles.list}>
      {points.map((point, index) => {
        const number = numbered && (
          <span className={styles.number} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        );
        const heading = (
          <Heading as={Tag} className={styles.rowTitle}>
            {point.to ? (
              <Link to={point.to} className={styles.rowLink}>
                {point.title}
              </Link>
            ) : (
              point.title
            )}
          </Heading>
        );
        const paragraphs = (Array.isArray(point.text) ? point.text : [point.text]).map((paragraph, i) => (
          <p key={i} className={styles.text}>
            {paragraph}
          </p>
        ));

        if (columns) {
          return (
            <li key={point.key} className={clsx(styles.row, styles.rowColumns, point.to && styles.rowLinked)}>
              <div className={styles.head}>
                {number}
                {heading}
                {point.tagline && <p className={styles.tagline}>{point.tagline}</p>}
              </div>
              <div className={styles.textColumn}>{paragraphs}</div>
            </li>
          );
        }

        return (
          <li key={point.key} className={clsx(styles.row, point.to && styles.rowLinked)}>
            {number}
            {point.icon && (
              <span className={styles.icon} aria-hidden="true">
                {point.icon}
              </span>
            )}
            <div className={styles.body}>
              {heading}
              {point.tagline && <p className={styles.tagline}>{point.tagline}</p>}
              {paragraphs}
            </div>
            {point.to && (
              <span className={styles.arrowBox} aria-hidden="true">
                <ArrowIcon />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      className={clsx(
        styles.block,
        inverse && styles.inverse,
        hasIntro && styles.split,
        columns && styles.columns,
        className
      )}
    >
      {hasIntro && (
        <div className={styles.intro}>
          {eyebrow && (
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <TitleTag className={styles.introTitle}>{title}</TitleTag>
          {description && <p className={styles.introText}>{description}</p>}
        </div>
      )}
      {list}
      {ctaButton && <div className={hasIntro ? styles.introAction : styles.ctaRow}>{ctaButton}</div>}
    </section>
  );
}
