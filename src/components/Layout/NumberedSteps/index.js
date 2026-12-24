import React from "react";
import clsx from "clsx";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import { getHeading } from "@site/src/utils/heading";
import Grid from "@site/src/components/Layout/Grid";
import styles from "./styles.module.css";

// Step / Numbered (Figma 963:22316) and Mobile / Step / Numbered
// (1080:25623), as an ordered list. layout "inline": the number sits left of
// the copy, steps stack. layout "stacked": a round brand-blue badge with a
// connector line above the copy, steps run side by side as a timeline and
// stack on small screens. mobileLayout switches the layout below 996px, so
// one list serves both screen sizes.

/**
 * Ordered list of numbered how-to steps, as a vertical list or a horizontal timeline.
 *
 * @param {object} props
 * @param {Array<{title: string, text?: (string|React.ReactNode)}>} props.steps Steps in order. A string `text` supports `[label](url)` links and `**bold**`.
 * @param {string} [props.layout="inline"] "inline" for a vertical list with the number left of each step, "stacked" for a timeline with a badge and connector line above each step.
 * @param {string} [props.mobileLayout] Layout below 996px, "inline" or "stacked". Defaults to `layout`.
 * @param {number} [props.start=1] Number of the first step.
 * @param {number} [props.headingLevel=3] Heading level of each step title. The look stays the same.
 * @param {string} [props.minItemWidth="240px"] Stacked layout only: minimum width of a step column. Lower it so all steps fit in one row at narrower widths.
 * @param {string} [props.className] Extra class on the list.
 */
export default function NumberedSteps({
  steps = [],
  layout = "inline",
  mobileLayout,
  start = 1,
  headingLevel,
  minItemWidth = "240px",
  className,
}) {
  const { Tag } = getHeading(headingLevel, 3);
  const stacked = layout === "stacked";
  const mobile = mobileLayout || layout;
  const switchesOnMobile = mobile !== layout;
  const mobileClassName = switchesOnMobile && (mobile === "stacked" ? styles.mobileStacked : styles.mobileInline);

  const items = steps.map((step, index) => (
    <li key={index} className={styles.step}>
      <span className={styles.marker} aria-hidden="true">
        <span className={styles.number}>{start + index}</span>
        {(stacked || mobile === "stacked") && <span className={styles.connector} />}
      </span>
      <div className={styles.copy}>
        <Tag className={styles.title}>{step.title}</Tag>
        {step.text && (
          <div className={styles.text}>
            {typeof step.text === "string" ? <p>{parseMarkdownLikeText(step.text)}</p> : step.text}
          </div>
        )}
      </div>
    </li>
  ));

  // The stacked timeline uses the shared Grid: equal columns of at least
  // minItemWidth (240px by default) that wrap to fewer columns on narrow
  // screens.
  if (stacked) {
    return (
      <Grid
        as="ol"
        start={start}
        minItemWidth={minItemWidth}
        gap="var(--site-space-xl) var(--site-space-md)"
        fit
        className={clsx(styles.steps, styles.stacked, mobileClassName, className)}
      >
        {items}
      </Grid>
    );
  }

  return (
    <ol className={clsx(styles.steps, styles.inline, mobileClassName, className)} start={start}>
      {items}
    </ol>
  );
}
