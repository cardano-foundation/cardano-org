import React from "react";
import { translate } from "@docusaurus/Translate";
import styles from "./styles.module.css";

/**
 * Overview row of the learning path on /learn: one step per stage with its
 * number, name and level. Each step jumps to its stage and opens it. A
 * horizontally scrolling row on phones. Figma "Stage Step (WIP)" (677:1195)
 * and "Mobile / Stage Step (WIP)" (811:5079).
 *
 * @param {object} props
 * @param {{ key: string, anchor: string, title: React.ReactNode, levelLabel: React.ReactNode }[]} props.stages Stages in path order.
 * @param {Function} [props.onSelect] Called with the stage key when a step is clicked.
 */
export default function StageOverview({ stages, onSelect }) {
  return (
    <nav
      className={styles.overview}
      aria-label={translate({ id: "learn.overview.ariaLabel", message: "Learning path stages" })}
    >
      <ol className={styles.steps}>
        {stages.map((stage, index) => (
          <li key={stage.key} className={styles.step}>
            <a
              className={styles.link}
              href={`#${stage.anchor}`}
              onClick={() => onSelect && onSelect(stage.key)}
            >
              <span className={styles.number}>
                {translate({ id: "learn.stage.dividerLabel", message: "Stage {number}" }, { number: index + 1 })}
              </span>
              <span className={styles.title}>{stage.title}</span>
              <span className={styles.level}>{stage.levelLabel}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
