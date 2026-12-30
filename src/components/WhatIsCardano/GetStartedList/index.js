import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

// Page-specific card for /what-is-cardano: Figma "Card / Get Started List
// (WIP)" (988:3989) and "Mobile / Card / Get Started List (WIP)" (1043:11376).
// The library marks it as work in progress and has no shared component for it
// yet. A Cardano Blue header band and numbered steps; each step is one link
// with a round arrow.

/**
 * Numbered list of first steps in a card with a header band.
 *
 * @param {object} props
 * @param {React.ReactNode} props.label Text of the header band, such as "Get started".
 * @param {Array<{key: string, title: React.ReactNode, text: React.ReactNode, to: string}>} props.steps
 *   The steps, in order. Each step links to `to`.
 * @param {string} [props.className] Extra class on the card.
 */
export default function GetStartedList({ label, steps, className }) {
  const arrow = useBaseUrl("/img/web2026/what-is-cardano/step-arrow.svg");
  return (
    <div className={clsx(styles.card, className)}>
      <p className={styles.header}>{label}</p>
      <ol className={styles.list}>
        {steps.map((step, index) => (
          <li key={step.key} className={styles.item}>
            <Link to={step.to} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.body}>
                <span className={styles.title}>{step.title}</span>
                <span className={styles.text}>{step.text}</span>
              </span>
              <img
                className={styles.arrow}
                src={arrow}
                width="45.4419"
                height="45.1028"
                alt=""
              />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
