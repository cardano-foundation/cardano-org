import React from 'react';
import clsx from 'clsx';
import { translate } from '@docusaurus/Translate';
import Tag from '@site/src/components/Layout/Tag';
import styles from './styles.module.css';

// Scrolls to a station, honours reduced motion, updates the hash without a
// jump and moves focus so keyboard and screen reader users follow along.
export function scrollToAnchor(id) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The sticky rail changes height between breakpoints, so the offset is
  // measured from the live rail height instead of a fixed scroll-margin.
  const rail = document.querySelector('[data-get-started-rail]');
  const navbar = document.querySelector('.navbar');
  const railHeight = rail && getComputedStyle(rail).position === 'sticky' ? rail.getBoundingClientRect().height : 0;
  const offset = railHeight + (navbar ? navbar.getBoundingClientRect().height : 0) + 16;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  // pushState keeps every station in the history, so the back button walks
  // back through the stations the way plain anchor links would.
  if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
  el.focus({ preventScroll: true });
}

// The status tag of the Figma "Get Started / Step Header": "Not yet" or
// "Confirmed", plus "Could not check yet" for a chain check without answer.
export function StatusTag({ state, className }) {
  if (state === 'done') {
    return <Tag variant="filled" className={className} label={translate({ id: 'getStarted.rail.chip.confirmed', message: 'Confirmed' })} />;
  }
  if (state === 'unknown') {
    return <Tag variant="muted" className={className} label={translate({ id: 'getStarted.station.state.unknown', message: 'Could not check yet' })} />;
  }
  return <Tag variant="outline" className={className} label={translate({ id: 'getStarted.rail.chip.notYet', message: 'Not yet' })} />;
}

// One step of the journey: the step header, a bold lead and body text on the
// left, the interactive panel on the right, and the check question under the text.
export default function Station({ anchor, number, title, state = 'open', lead, body, question, children }) {
  const titleId = `${anchor}-title`;
  return (
    <section
      id={anchor}
      tabIndex={-1}
      aria-labelledby={titleId}
      className={clsx(styles.station, styles[`station_${state}`])}
    >
      <div className={styles.stationText}>
        <header className={styles.stepHeader}>
          <div className={styles.stepTop}>
            <span className={styles.stepNumber} aria-hidden="true">{state === 'done' ? '✓' : number}</span>
            <p className={styles.stepLabel}>
              {translate({ id: 'getStarted.station.stepOf', message: 'Step {number} of 5' }, { number })}
            </p>
          </div>
          <h2 id={titleId} className={styles.stepTitle}>{title}</h2>
          <div className={styles.stepStatus}><StatusTag state={state} /></div>
        </header>
        {lead && <p className={styles.lead}>{lead}</p>}
        {body && <div className={styles.body}>{body}</div>}
      </div>
      <div className={styles.panel}>{children}</div>
      {question && (
        <details className={styles.question}>
          <summary className={styles.questionSummary}>
            {translate({ id: 'getStarted.question.kicker', message: 'Quick check' })}
          </summary>
          <div className={styles.questionBody}>{question}</div>
        </details>
      )}
    </section>
  );
}
