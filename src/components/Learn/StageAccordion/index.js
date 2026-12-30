import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

/**
 * One stage of the /learn accordion: a header with the stage eyebrow, the
 * stage name as a toggle button, a summary, a meta line and a plus or minus
 * icon, and a panel below it. The whole header is the click target. The
 * open state lives in the page, so the overview row can open a stage.
 * Figma "Accordion / Stage Header" (683:1785) and "Mobile / Stage Accordion
 * Header (WIP)" (811:5102).
 *
 * @param {object} props
 * @param {string} props.id Base id, used for the section anchor, the button and the panel.
 * @param {React.ReactNode} props.eyebrow Line above the title, for example "Stage 1 · Beginner".
 * @param {React.ReactNode} props.title Stage name, the label of the toggle button.
 * @param {React.ReactNode} [props.summary] One line below the title.
 * @param {React.ReactNode} [props.meta] Topic count, right of the text on desktop.
 * @param {React.ReactNode} [props.mobileMeta] Extra text appended to the meta line on phones only.
 * @param {boolean} props.open Shows the panel.
 * @param {Function} props.onToggle Called when the header is clicked.
 * @param {number} [props.headingLevel=2] Heading level of the title, 2 to 6.
 * @param {React.ReactNode} props.children Panel content.
 */
export default function StageAccordion({
  id,
  eyebrow,
  title,
  summary,
  meta,
  mobileMeta,
  open,
  onToggle,
  headingLevel = 2,
  children,
}) {
  const Heading = `h${Math.min(Math.max(headingLevel, 2), 6)}`;
  const buttonId = `${id}-toggle`;
  const panelId = `${id}-panel`;
  return (
    <section id={id} className={clsx(styles.stage, open && styles.open)}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading className={styles.heading}>
          <button
            type="button"
            id={buttonId}
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
          >
            {title}
          </button>
        </Heading>
        {summary && <p className={styles.summary}>{summary}</p>}
        {(meta || mobileMeta) && (
          <p className={styles.meta}>
            {meta}
            {mobileMeta && <span className={styles.mobileMeta}>{" · "}{mobileMeta}</span>}
          </p>
        )}
        <span className={styles.icon} aria-hidden="true" />
      </div>
      <div id={panelId} role="region" aria-labelledby={buttonId} className={styles.panel} hidden={!open}>
        {children}
      </div>
    </section>
  );
}
