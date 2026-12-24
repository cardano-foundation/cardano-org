import React from 'react';
import clsx from 'clsx';
import { translate } from '@docusaurus/Translate';
import { UNKNOWN } from '@site/src/utils/getStarted/status.mjs';
import { allDone, doneCount } from '@site/src/utils/getStarted/stations.mjs';
import { scrollToAnchor } from './Station';
import styles from './styles.module.css';

function segmentState(station, index, nextIndex) {
  if (station.done === true) return 'done';
  if (index === nextIndex) return 'current';
  if (station.done === UNKNOWN) return 'unknown';
  return 'upcoming';
}

function stateText(station) {
  if (station.done === true) return translate({ id: 'getStarted.station.state.done', message: 'Done' });
  if (station.done === UNKNOWN) return translate({ id: 'getStarted.station.state.unknown', message: 'Could not check yet' });
  return translate({ id: 'getStarted.station.state.open', message: 'Open' });
}

// Figma "Progress / Stepper · sm" with five "Progress / Segment" links, and
// "Mobile / Progress / Stepper" below 997px. Sticky under the navbar.
export default function ProgressRail({ stations, account, checking, error, lastChecked, onRefresh, nextIndex, locale }) {
  const timeFormat = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' });
  const finished = allDone(stations);
  const stepText = finished
    ? translate({ id: 'getStarted.done.progress', message: '{done} of 5 done' }, { done: doneCount(stations) })
    : translate({ id: 'getStarted.station.stepOf', message: 'Step {number} of 5' }, { number: (nextIndex ?? 0) + 1 });
  const current = !finished && nextIndex !== null ? stations[nextIndex] : null;
  const connectionLabel = account && (account.ownership === 'wallet-confirmed'
    ? translate({ id: 'getStarted.rail.walletConnected', message: 'Wallet connected' })
    : translate({ id: 'getStarted.rail.tracking', message: 'Tracking address' }));

  return (
    <div className={styles.rail} data-get-started-rail="" role="region" aria-label={translate({ id: 'getStarted.rail.label', message: 'Your progress' })}>
      <div className={styles.railInner}>
        <div className={styles.railLead}>
          <p className={styles.railEyebrow}>{translate({ id: 'getStarted.rail.label', message: 'Your progress' })}</p>
          <p className={styles.railStatus}>
            {stepText}
            {current && <span className={styles.railStatusLabel}>{' · '}{current.railLabel}</span>}
          </p>
        </div>

        <nav aria-label={translate({ id: 'getStarted.rail.stepsLabel', message: 'Steps' })} className={styles.railSteps}>
          {stations.map((s, i) => {
            const state = segmentState(s, i, nextIndex);
            return (
              <a
                key={s.key}
                href={`#${s.anchor}`}
                aria-current={i === nextIndex ? 'step' : undefined}
                className={clsx(styles.segment, styles[`segment_${state}`])}
                onClick={(e) => { e.preventDefault(); scrollToAnchor(s.anchor); }}
              >
                <span className={styles.segmentRail} aria-hidden="true"><span className={styles.segmentFill} /></span>
                <span className={styles.segmentLabel}>
                  <span className={styles.segmentNumber}>{i + 1}</span>
                  <span className={styles.segmentText}>{s.railLabel}</span>
                </span>
                <span className={styles.srOnly}>{stateText(s)}</span>
              </a>
            );
          })}
        </nav>

        <div className={styles.railAction}>
          {account ? (
            <>
              <p className={styles.railMeta}>
                <span className={styles.railConnection}>{connectionLabel}</span>
                {lastChecked && (
                  <span>{translate({ id: 'getStarted.rail.lastChecked', message: 'last checked {time}' }, { time: timeFormat.format(lastChecked) })}</span>
                )}
              </p>
              <button type="button" className={clsx('button button--outline button--primary', styles.railButton)} onClick={onRefresh} disabled={checking}>
                {checking
                  ? translate({ id: 'getStarted.rail.checking', message: 'Checking' })
                  : translate({ id: 'getStarted.rail.refresh', message: 'Refresh' })}
              </button>
            </>
          ) : (
            <a
              href="#connect"
              className={clsx('button button--outline button--primary', styles.railButton)}
              onClick={(e) => { e.preventDefault(); scrollToAnchor('connect'); }}
            >
              {translate({ id: 'getStarted.connect.tab.wallet', message: 'Connect wallet' })}
            </a>
          )}
        </div>
      </div>
      {error && (
        <p className={styles.railError} role="status">
          {translate({ id: 'getStarted.rail.error', message: 'Chain check unavailable, try again.' })}
        </p>
      )}
    </div>
  );
}
