import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { translate } from '@docusaurus/Translate';
import Tag from '@site/src/components/Layout/Tag';
import { DEMO_PHRASE, makeExercise } from '@site/src/utils/getStarted/demoPhrase.mjs';
import styles from './styles.module.css';

export default function PhraseSimulator({ passed, onPassed }) {
  // The exercise is created on click, never during render, so the server
  // and the first client render agree and no random value leaks into SSR.
  const [rounds, setRounds] = useState(null);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState(null);
  // The words are hidden while a question is open, so the answer can't be
  // read off the list. After a wrong pick the visitor may show them again.
  const [revealed, setRevealed] = useState(false);

  const start = () => { setRounds(makeExercise()); setRound(0); setPicked(null); setRevealed(false); };
  const current = rounds ? rounds[round] : null;
  const isCorrect = current && picked !== null && picked === current.answer;
  const masked = Boolean(current) && !revealed;
  const nextRef = useRef(null);

  // A correct pick disables the button that had focus, so focus moves on to
  // the button that continues the exercise.
  useEffect(() => {
    if (isCorrect) nextRef.current?.focus();
  }, [isCorrect]);

  const next = () => {
    if (round + 1 >= rounds.length) {
      onPassed();
      setRounds(null);
    } else {
      setRound(round + 1);
      setPicked(null);
      setRevealed(false);
    }
  };

  return (
    <>
      <div className={styles.panelHeader}>
        <h3 className={styles.panelTitle}>{translate({ id: 'getStarted.phrase.demoLabel', message: 'Demo recovery phrase' })}</h3>
        <Tag variant="muted" label={translate({ id: 'getStarted.phrase.demoBanner', message: 'Demo only' })} />
      </div>
      <p className={styles.panelNote}>
        {translate({ id: 'getStarted.phrase.demoBannerText', message: 'cardano.org will never ask for a real phrase, and neither will anyone honest. These twelve words are not a real phrase.' })}
      </p>
      <ol className={styles.phraseGrid} aria-label={translate({ id: 'getStarted.phrase.demoLabel', message: 'Demo recovery phrase' })}>
        {DEMO_PHRASE.map((word, i) => (
          <li key={word} className={styles.phraseWord}>
            <span className={styles.phraseIndex}>{i + 1}</span>
            {masked ? (
              <>
                <span className={styles.phraseMask} aria-hidden="true" />
                <span className={styles.srOnly}>{translate({ id: 'getStarted.phrase.hiddenWord', message: 'hidden' })}</span>
              </>
            ) : word}
          </li>
        ))}
      </ol>

      {passed && !rounds && (
        <p className={styles.resultNote}>
          {translate({ id: 'getStarted.phrase.passed', message: 'Passed. Now do the same with your real phrase, on paper.' })}{' '}
          <button type="button" className="button button--link" onClick={start}>
            {translate({ id: 'getStarted.phrase.again', message: 'Practise again' })}
          </button>
        </p>
      )}
      {!passed && !rounds && (
        <button type="button" className={`button button--primary ${styles.panelButton}`} onClick={start}>
          {translate({ id: 'getStarted.phrase.start', message: 'Start the check' })}
        </button>
      )}

      {current && (
        <div role="group" aria-labelledby="phrase-question" className={styles.exercise}>
          <h3 id="phrase-question" className={styles.questionTitle}>
            {translate({ id: 'getStarted.phrase.question', message: 'Which is word {position}?' }, { position: current.position })}
          </h3>
          <div className={styles.options}>
            {current.options.map((word, i) => (
              <button
                key={word}
                type="button"
                className={clsx(styles.option, picked === i && (isCorrect ? styles.optionCorrect : styles.optionWrong))}
                aria-pressed={picked === i}
                disabled={isCorrect}
                onClick={() => setPicked(i)}
              >
                <span className={styles.optionLabel} aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                <span>{word}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className={styles.exerciseFeedback}>
            {picked !== null && !isCorrect && translate({ id: 'getStarted.phrase.wrongHidden', message: 'Not quite. Try again, or show the words to check.' })}
            {isCorrect && translate({ id: 'getStarted.phrase.right', message: 'Correct. {done} of {total} checked.' }, { done: round + 1, total: rounds.length })}
          </p>
          {picked !== null && !isCorrect && (
            <button
              type="button"
              className={`button button--link ${styles.phraseToggle}`}
              onClick={() => setRevealed(!revealed)}
            >
              {revealed
                ? translate({ id: 'getStarted.phrase.hideWords', message: 'Hide the words' })
                : translate({ id: 'getStarted.phrase.showWords', message: 'Show the words' })}
            </button>
          )}
          {isCorrect && (
            <button type="button" className="button button--primary" onClick={next} ref={nextRef}>
              {round + 1 >= rounds.length
                ? translate({ id: 'getStarted.phrase.finish', message: 'Finish' })
                : translate({ id: 'getStarted.phrase.next', message: 'Next word' })}
            </button>
          )}
        </div>
      )}
    </>
  );
}
