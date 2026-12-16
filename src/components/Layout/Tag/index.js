import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const VARIANTS = {
  outline: styles.outline,
  ghost: styles.ghost,
  muted: styles.muted,
  filled: styles.filled,
};

/**
 * Compact pill label for a category or a filter. Renders a span, a link when
 * `to` is set, or a toggle button when `onClick` is set.
 *
 * @param {object} props
 * @param {React.ReactNode} props.label Tag text, already translated.
 * @param {string} [props.variant="outline"] Emphasis: "filled" (high, for example the selected filter), "outline" or "ghost" (default), or "muted" (inactive).
 * @param {string} [props.to] Link target. Renders the tag as a link.
 * @param {Function} [props.onClick] Click handler. Renders the tag as a button.
 * @param {boolean} [props.pressed] Pressed state of a toggle button, sets aria-pressed. Only used with `onClick`.
 * @param {string} [props.className] Extra class on the tag.
 */
export default function Tag({ label, variant = "outline", to, onClick, pressed, className }) {
  const classes = clsx(styles.tag, VARIANTS[variant] || VARIANTS.outline, (to || onClick) && styles.interactive, className);
  if (to) {
    return (
      <Link to={to} className={classes}>
        {label}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick} aria-pressed={pressed}>
        {label}
      </button>
    );
  }
  return <span className={classes}>{label}</span>;
}
