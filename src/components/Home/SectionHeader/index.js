import React from "react";
import clsx from "clsx";
import ArrowLink from "@site/src/components/Layout/ArrowLink";
import styles from "./styles.module.css";

/**
 * Homepage section heading from the Figma "Landing Home" page: a Headline 1
 * title with a "See all" style link on the right, as above "Results on
 * Cardano." and "Latest from Cardano.". Below 996px the link is hidden; the
 * section repeats it below its content (see MobileLink).
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Heading text, already translated.
 * @param {string} [props.linkTo] Target of the link on the right.
 * @param {React.ReactNode} [props.linkLabel] Link text, already translated.
 * @param {boolean} [props.divider=false] Draws a hairline below the heading row.
 * @param {string} [props.id] Id of the heading, for aria-labelledby.
 * @param {string} [props.className] Extra class on the wrapper.
 */
export default function SectionHeader({ title, linkTo, linkLabel, divider = false, id, className }) {
  return (
    <div className={clsx(styles.header, divider && styles.divider, className)}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {linkTo && linkLabel && (
        <ArrowLink to={linkTo} className={styles.link}>
          {linkLabel}
        </ArrowLink>
      )}
    </div>
  );
}

/**
 * The section's "See all" link below its content, shown only below 996px,
 * where the Figma mobile frame moves it out of the heading row.
 *
 * @param {object} props
 * @param {string} props.to Link target.
 * @param {React.ReactNode} props.children Link text, already translated.
 */
export function MobileLink({ to, children }) {
  return (
    <p className={styles.mobileLink}>
      <ArrowLink to={to}>{children}</ArrowLink>
    </p>
  );
}
