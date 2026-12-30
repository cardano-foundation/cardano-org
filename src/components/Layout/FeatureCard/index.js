import React from "react";
import clsx from "clsx";
import { getHeading } from "@site/src/utils/heading";
import styles from "./styles.module.css";

/**
 * Numbered concept card: an eyebrow with a brand dot and a number in the top
 * row, a title, and body text, on a bordered card. Made for a grid or a
 * carousel of features that read in order.
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Card title.
 * @param {React.ReactNode} [props.eyebrow] Short uppercase label next to the dot.
 * @param {React.ReactNode} [props.number] Position in the series, for example "01".
 * @param {React.ReactNode} [props.children] Body text.
 * @param {number} [props.headingLevel=3] Heading level of the title, 1 to 6. The look stays the same.
 * @param {string} [props.bodyTone="secondary"] Color of the body text: "secondary" or "primary".
 * @param {string} [props.className] Extra class on the card.
 */
export default function FeatureCard({
  title,
  eyebrow,
  number,
  children,
  headingLevel = 3,
  bodyTone = "secondary",
  className,
}) {
  const { Tag } = getHeading(headingLevel, 3);
  return (
    <div className={clsx(styles.card, className)}>
      {(eyebrow || number) && (
        <div className={styles.top}>
          {eyebrow && (
            <span className={styles.eyebrow}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.eyebrowText}>{eyebrow}</span>
            </span>
          )}
          {number && <span className={styles.number}>{number}</span>}
        </div>
      )}
      <Tag className={styles.title}>{title}</Tag>
      {children && <div className={clsx(styles.body, bodyTone === "primary" && styles.bodyPrimary)}>{children}</div>}
    </div>
  );
}
