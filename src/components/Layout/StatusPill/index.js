import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

// Small label for a state such as "Open" or "Live", a vote, or a governance
// role. The dot carries the meaning in color; the label stays in the text
// color for contrast. The label is whatever the caller passes, translated.

const TONES = {
  // Status (Figma "Tag / Status")
  info: styles.info,
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
  neutral: styles.neutral,
  // Vote (Figma "Tag / Vote")
  yes: styles.yes,
  no: styles.no,
  abstain: styles.abstain,
  // Governance role (Figma "Tag / Role")
  drep: styles.drep,
  committee: styles.committee,
  pool: styles.pool,
  funding: styles.funding,
};

/**
 * Small pill with a colored dot for a state such as "Open" or "Live", a vote,
 * or a governance role.
 *
 * @param {object} props
 * @param {React.ReactNode} props.label Pill text, already translated.
 * @param {string} [props.tone="neutral"] Dot color. Status: "info", "success", "warning", "danger", or "neutral". Vote: "yes", "no", or "abstain". Role: "drep", "committee", "pool", or "funding".
 * @param {string} [props.className] Extra class on the pill.
 */
export default function StatusPill({ label, tone = "neutral", className }) {
  return (
    <span className={clsx(styles.pill, TONES[tone] || TONES.neutral, className)}>
      <span className={styles.dot} aria-hidden="true" />
      {label}
    </span>
  );
}
