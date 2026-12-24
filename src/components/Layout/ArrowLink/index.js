import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

/**
 * Text link with a trailing chevron, for "See all" style links under a
 * section or card list. Hover turns it to the accent color with an underline.
 *
 * @param {object} props
 * @param {string} props.to Link target, internal path or external URL.
 * @param {React.ReactNode} props.children Link text, already translated.
 * @param {boolean} [props.showIcon=true] Shows the chevron after the text.
 * @param {string} [props.className] Extra class on the link.
 */
export default function ArrowLink({ to, children, showIcon = true, className }) {
  return (
    <Link to={to} className={clsx(styles.link, className)}>
      <span className={styles.label}>{children}</span>
      {showIcon && (
        <svg
          className={styles.icon}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M5 3L9 7L5 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </Link>
  );
}
