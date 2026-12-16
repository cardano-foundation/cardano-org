import React from "react";
import clsx from "clsx";
import { translate } from "@docusaurus/Translate";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import { getHeading } from "@site/src/utils/heading";
import styles from "./styles.module.css";

// The worked example card of Block / Worked Example (Figma 1080:25825, WIP)
// and its mobile version (1080:25856): an eyebrow, a title, the terms of a
// formula in one row (one per line below 996px), and a closing note. The
// intro above the card in the design is Featured Title With Text.

/**
 * A formula worked through term by term, such as fee or minimum ada calculations.
 *
 * @param {object} props
 * @param {string} props.title Title of the example, for example "An ada-only output of about 67 bytes".
 * @param {Array<{value: string, label: string, result?: boolean}>} props.terms Terms in reading order. `value` includes its operator ("+ 67", "= 978,370"). `result` shows the value in the accent color.
 * @param {string} [props.eyebrow] Small all-caps line above the title. Defaults to the translated "Worked example".
 * @param {string} [props.note] Text below the terms. Supports `[label](url)` links and `**bold**`.
 * @param {number} [props.headingLevel=3] Heading level of the title. The look stays the same.
 * @param {string} [props.className] Extra class on the wrapper.
 */
export default function WorkedExample({ title, terms = [], eyebrow, note, headingLevel, className }) {
  const { Tag } = getHeading(headingLevel, 3);

  return (
    <div className={clsx(styles.example, className)}>
      <p className={styles.eyebrow}>
        {eyebrow ?? translate({ id: "workedExample.eyebrow", message: "Worked example" })}
      </p>
      <Tag className={styles.title}>{title}</Tag>
      <ul className={styles.terms}>
        {terms.map((term, index) => (
          <li key={index} className={clsx(styles.term, term.result && styles.result)}>
            <span className={styles.value}>{term.value}</span>
            <span className={styles.label}>{term.label}</span>
          </li>
        ))}
      </ul>
      {note && <p className={styles.note}>{parseMarkdownLikeText(note)}</p>}
    </div>
  );
}
