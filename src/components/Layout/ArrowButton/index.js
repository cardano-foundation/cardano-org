import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const VARIANTS = {
  plain: styles.plain,
  outline: styles.outline,
  filled: styles.filled,
};

// Geometry from the Figma "Button / Arrow" set (80 x 80 frame). The plain
// arrow is larger and has no circle.
function ArrowGlyph({ variant }) {
  if (variant === "plain") {
    return (
      <path
        className={styles.arrow}
        d="M58 39.9091L22 39.9091M35.5 53.8182L22 39.9091L35.5 26"
        strokeWidth="2.45455"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }
  return (
    <>
      <circle className={styles.circle} cx="39.5" cy="40.5" r="26.5" />
      <path
        className={styles.arrow}
        d="M51 40.511L27 40.511M38.1724 52.0219L27 40.511L38.1724 29"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

/**
 * Round arrow control for carousels and pagination. Renders a button, or a
 * link when `to` is set. The label is not shown, it names the control for
 * screen readers.
 *
 * @param {object} props
 * @param {string} props.label Accessible name, already translated, such as "Next slide".
 * @param {string} [props.direction="left"] Arrow direction: "left" or "right".
 * @param {string} [props.variant="plain"] Style: "plain" (arrow only), "outline" (circle outline), or "filled" (solid circle).
 * @param {Function} [props.onClick] Click handler for the button.
 * @param {string} [props.to] Link target. Renders a link instead of a button.
 * @param {boolean} [props.disabled=false] Disables the button, for example at the end of a carousel.
 * @param {number} [props.size=80] Width and height in pixels.
 * @param {string} [props.className] Extra class on the control.
 */
export default function ArrowButton({
  label,
  direction = "left",
  variant = "plain",
  onClick,
  to,
  disabled = false,
  size = 80,
  className,
}) {
  const resolvedVariant = VARIANTS[variant] ? variant : "plain";
  const classes = clsx(
    styles.control,
    VARIANTS[resolvedVariant],
    direction === "right" && styles.right,
    className,
  );
  const svg = (
    <svg
      className={styles.svg}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <ArrowGlyph variant={resolvedVariant} />
    </svg>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={label}>
        {svg}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} aria-label={label} onClick={onClick} disabled={disabled}>
      {svg}
    </button>
  );
}
