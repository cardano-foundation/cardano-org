import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { getHeading } from "@site/src/utils/heading";
import styles from "./styles.module.css";

/**
 * Full-width brand-blue band with a short title on the left and a row of
 * step links on the right, joined by arrows. Use it for a guided path through
 * several pages, such as "Get started, then write smart contracts".
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Band title, already translated. Shown in capitals.
 * @param {React.ReactNode} [props.subtitle] Line under the title, already translated.
 * @param {Array<{to: string, label: React.ReactNode}>} props.items Steps in order: target and translated label.
 * @param {number} [props.headingLevel=2] Heading level of the title, 1 to 6, or 0 for no heading. The look stays the same.
 * @param {string} [props.className] Extra class on the band.
 */
export default function PathsBand({ title, subtitle, items = [], headingLevel = 2, className }) {
  const { Tag } = getHeading(headingLevel, 2);
  return (
    <section className={clsx(styles.band, className)}>
      <div className={styles.intro}>
        <Tag className={styles.title}>{title}</Tag>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <ol className={styles.steps}>
        {items.map((item, index) => (
          <li key={item.to} className={styles.step}>
            {index > 0 && (
              <svg
                className={styles.arrow}
                width="32"
                height="32"
                viewBox="0 0 31.9586 31.9586"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M5.32422 15.9797H26.6299M18.6447 7.98926L26.6299 15.9797L18.6447 23.9685"
                  stroke="currentColor"
                  strokeWidth="1.99741"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <Link to={item.to} className={styles.link}>
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
