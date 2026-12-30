import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { getHeading } from "@site/src/utils/heading";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import styles from "./styles.module.css";

// Page-specific block for /what-is-cardano: Figma "History - C: Two chapters"
// (1020:33342, mobile 1030:42757). An eyebrow with a dot and a Headline 1
// title on the left, chapters with an eyebrow, a Headline 3 title, text and a
// button on the right. The library has no split block with chapters yet.

/**
 * Split block with a title column and a list of chapters.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.eyebrow] All-caps line with a dot above the title.
 * @param {React.ReactNode} props.title Title of the left column.
 * @param {Array<{key: string, eyebrow?: React.ReactNode, title: React.ReactNode, text: string, button?: {label: React.ReactNode, to: string, variant?: "primary"|"outline"}}>} props.chapters
 *   Chapters, in order. `text` accepts markdown links.
 * @param {number} [props.headingLevel=2] Heading level of the title; chapter titles sit one level below.
 * @param {string} [props.id] Anchor id of the section.
 * @param {string} [props.className] Extra class on the section.
 */
export default function HistoryChapters({ eyebrow, title, chapters, headingLevel, id, className }) {
  const { Tag } = getHeading(headingLevel, 2);
  const ChapterTag = Tag === "div" ? "div" : `h${Math.min(Number(Tag.slice(1)) + 1, 6)}`;
  return (
    <section id={id} className={clsx(styles.block, className)}>
      <div className={styles.intro}>
        {eyebrow && (
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <Tag className={styles.title}>{title}</Tag>
      </div>
      <div className={styles.chapters}>
        {chapters.map((chapter) => (
          <article key={chapter.key} className={styles.chapter}>
            {chapter.eyebrow && <p className={styles.chapterEyebrow}>{chapter.eyebrow}</p>}
            <ChapterTag className={styles.chapterTitle}>{chapter.title}</ChapterTag>
            <p className={styles.chapterText}>{parseMarkdownLikeText(chapter.text)}</p>
            {chapter.button && (
              <div className={styles.action}>
                <Link
                  to={chapter.button.to}
                  className={clsx(
                    "button button--primary button--lg",
                    chapter.button.variant === "outline" && "button--outline",
                    styles.button
                  )}
                >
                  {chapter.button.label}
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
