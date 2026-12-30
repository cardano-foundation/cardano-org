import React, { useState } from 'react';
import { translate } from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import HighlightCallout from '@site/src/components/Layout/HighlightCallout';
import { allDone, doneCount } from '@site/src/utils/getStarted/stations.mjs';
import { shortenAddress } from '@site/src/utils/cardano/address.mjs';
import { shareOrCopy } from '@site/src/utils/useCopyToClipboard';
import { scrollToAnchor } from './Station';
import { EXPLORER_STAKE_URL } from './ConnectStation';
import styles from './styles.module.css';

const SHARE_URL = 'https://cardano.org/get-started';

export function drepLabel(status, names) {
  if (status.drepKind === 'abstain') return translate({ id: 'getStarted.done.drepAbstain', message: 'Always abstain' });
  if (status.drepKind === 'noConfidence') return translate({ id: 'getStarted.done.drepNoConfidence', message: 'No confidence' });
  return names.drepName || shortenAddress(status.drepId);
}

// Full sentences for the delegate station and the completion card, so both
// say what the thing is (a pool, a DRep, a protocol vote option), not only its name.
export function poolSentence(status, names) {
  return translate({ id: 'getStarted.done.pool', message: 'Your stake pool: {pool}' }, { pool: poolLabel(status, names) });
}

export function voteSentence(status, names) {
  if (status.drepKind === 'drep') {
    return translate({ id: 'getStarted.done.drep', message: 'Your DRep: {drep}' }, { drep: drepLabel(status, names) });
  }
  return translate({ id: 'getStarted.done.voteOption', message: 'Your vote: {option}' }, { option: drepLabel(status, names) });
}

export function poolLabel(status, names) {
  return names.poolTicker ? `${names.poolTicker} ${names.poolName || ''}`.trim() : (names.poolName || shortenAddress(status.poolId));
}

// Figma "Completion": a "Banner / Explainer" with the "YOU ARE IN" eyebrow and
// two buttons. Until all five steps are done, the same banner lists the open ones.
export default function Completion({ stations, account, status, names }) {
  const [shareState, setShareState] = useState(null);
  const finished = allDone(stations);

  if (!finished) {
    const open = stations.filter((s) => s.done !== true);
    return (
      <HighlightCallout
        className={styles.completion}
        eyebrow={translate({ id: 'getStarted.done.progress', message: '{done} of 5 done' }, { done: doneCount(stations) })}
      >
        <ul className={styles.openList}>
          {open.map((s) => (
            <li key={s.key}>
              <a
                href={`#${s.anchor}`}
                className="button button--outline button--primary"
                onClick={(e) => { e.preventDefault(); scrollToAnchor(s.anchor); }}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </HighlightCallout>
    );
  }

  const confirmed = account.ownership === 'wallet-confirmed';
  const onShare = async () => {
    const result = await shareOrCopy(translate({
      id: 'getStarted.done.shareText',
      message: 'I just set up my first Cardano wallet and delegated my stake and my vote. Start here: {url}',
    }, { url: SHARE_URL }));
    setShareState(result);
  };

  return (
    <HighlightCallout
      className={styles.completion}
      eyebrow={confirmed
        ? translate({ id: 'getStarted.done.titleYou', message: 'You are in' })
        : translate({ id: 'getStarted.done.titleAddress', message: 'This address is all set' })}
    >
      <p>{translate({ id: 'getStarted.done.lead', message: 'With all five steps done, your wallet, your stake and your vote are set. Keep going on the learning path, or test what you learned.' })}</p>
      <div className={styles.completionDetails}>
        <p>
          {translate({ id: 'getStarted.done.address', message: 'Stake address' })}:{' '}
          <Link className={styles.mono} href={`${EXPLORER_STAKE_URL}${account.stakeAddress}`} target="_blank" rel="noopener noreferrer">
            {shortenAddress(account.stakeAddress)}
          </Link>
        </p>
        <p>{poolSentence(status, names)}</p>
        <p>{voteSentence(status, names)}</p>
        {!confirmed && <p>{translate({ id: 'getStarted.done.shareUnverified', message: 'Connect the wallet that owns this address to share your progress.' })}</p>}
      </div>
      <div className={styles.completionActions}>
        <Link className="button button--primary" to="/learn">
          {translate({ id: 'getStarted.done.learn', message: 'Continue on the learning path' })}
        </Link>
        <Link className="button button--accent" to="/quiz">
          {translate({ id: 'getStarted.done.quiz', message: 'Test what you learned' })}
        </Link>
        {confirmed && (
          <button type="button" className="button button--outline button--primary" onClick={onShare}>
            {shareState === 'copied'
              ? translate({ id: 'getStarted.done.copied', message: 'Copied to clipboard' })
              : translate({ id: 'getStarted.done.share', message: 'Share' })}
          </button>
        )}
      </div>
      {shareState === 'failed' && <p className={styles.fieldError} role="alert">{translate({ id: 'getStarted.done.shareFailed', message: 'Sharing is not available in this browser.' })}</p>}
    </HighlightCallout>
  );
}
