import React, { useState, useEffect, useRef } from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { computeTier } from '@site/src/utils/quizProgress.mjs';
import { getTierLabels } from '@site/src/data/quiz/tierLabels';
import QuizShare from '../QuizShare';
import { renderBadgePng } from '../QuizShare/renderBadge';
import { shuffle } from '@site/src/utils/random';
import styles from './styles.module.css';

const shuffleOptions = (question) => {
  const withIndex = question.options.map((option, index) => ({
    text: option,
    isCorrect: index === question.correctAnswer,
  }));
  const shuffled = shuffle(withIndex);
  return {
    ...question,
    options: shuffled.map((opt) => opt.text),
    correctAnswer: shuffled.findIndex((opt) => opt.isCorrect),
  };
};

const sampleQuestions = (quizData, questionCount) => {
  if (!quizData || !quizData.questions) return [];
  return shuffle(quizData.questions)
    .slice(0, Math.min(questionCount, quizData.questions.length))
    .map(shuffleOptions);
};

// Deterministic selection for the first render, so the static build and the
// browser render the same markup. The random sample replaces it after mount.
const firstQuestions = (quizData, questionCount) => {
  if (!quizData || !quizData.questions) return [];
  return quizData.questions.slice(0, Math.min(questionCount, quizData.questions.length));
};

const tierLabel = (tier) => getTierLabels()[tier];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
  </svg>
);

const CrossIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
  </svg>
);

/**
 * Multiple choice quiz with progress bar, explanations and a result screen.
 *
 * @param {object} props
 * @param {object} props.quizData Quiz with `title`, optional `description` and `questions` (`question`, `options`, `correctAnswer`, optional `explanation` and `sourceUrl`).
 * @param {number} [props.questionCount=5] Number of questions drawn at random per run.
 * @param {boolean} [props.allowRetry=true] Shows a retry button after a wrong answer.
 * @param {number} [props.passingScore=60] Percentage needed for the success result.
 * @param {Function} [props.onRecord=null] Called with `(score, total)` after a scored run. Turns on hub mode with tiers, badge, share and practice rounds.
 * @param {object} [props.academyCta=null] Hub mode link with `href`, `label`, `certifiedLabel` (silver and gold) and `ariaLabel`.
 */
const Quiz = ({
  quizData,
  questionCount = 5,
  allowRetry = true,
  passingScore = 60,
  onRecord = null,
  academyCta = null,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [answerResults, setAnswerResults] = useState([]);
  const [questions, setQuestions] = useState(() => firstQuestions(quizData, questionCount));
  // 'normal' records progress in hub mode, 'practice' re-runs missed questions unscored.
  // After each practice run the remaining misses are recomputed, so the loop
  // continues until every missed question has been answered correctly once.
  const [mode, setMode] = useState('normal');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- randomize only after hydration, see firstQuestions
    setQuestions(sampleQuestions(quizData, questionCount));
    // Runs once on mount. A later prop change must not reshuffle a quiz in progress.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [missedQuestions, setMissedQuestions] = useState([]);

  const isHubMode = typeof onRecord === 'function';
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  // Computed unconditionally (not just inside the result branch below) so
  // the badge effect's hook order never depends on whether the quiz has
  // data yet or has been completed.
  const tier = computeTier(score, totalQuestions);
  const isPractice = mode === 'practice';
  // The badge only appears for a scored hub run above the learning tier,
  // never for practice rounds or classic (non-hub) embeds like /common-scams.
  const showBadge = isQuizComplete && isHubMode && !isPractice && tier !== 'learning';

  // Renders the shareable result badge once per finished, badge-eligible
  // run and holds an object URL for the inline <img>. The underlying
  // promise is exposed via getBadgeBlob() below so the share button reuses
  // this exact render instead of producing a second image.
  const [badgeUrl, setBadgeUrl] = useState(null);
  const [badgeStatus, setBadgeStatus] = useState('idle');
  const badgePromiseRef = useRef(null);
  const starburstUrl = useBaseUrl('/img/brand-assets/cardano-starburst-blue.svg');
  const {i18n} = useDocusaurusContext();

  useEffect(() => {
    if (!showBadge) {
      badgePromiseRef.current = null;
      return undefined;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- the badge is rendered from an external canvas API, this marks that async work as started
    setBadgeStatus('pending');
    // Spelled-out month: a purely numeric date is ambiguous across locales
    // on an image that travels internationally.
    const dateLabel = new Date().toLocaleDateString(i18n.currentLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const promise = renderBadgePng({
      quizTitle: quizData.title,
      results: answerResults,
      score,
      total: totalQuestions,
      tierKey: tier,
      tierLabel: tierLabel(tier),
      dateLabel,
      starburstUrl,
    });
    badgePromiseRef.current = promise;

    let cancelled = false;
    promise
      .then((blob) => {
        if (cancelled) return;
        setBadgeStatus('ready');
        setBadgeUrl(URL.createObjectURL(blob));
      })
      .catch(() => {
        // Badge rendering failed (fonts, canvas, image load): the result
        // screen keeps working without it, see the badgeStatus === 'error'
        // check below.
        if (cancelled) return;
        setBadgeStatus('error');
      });

    return () => {
      cancelled = true;
      // Reset here, not just on the next eligible run: without this, a
      // second finished run repaints the result screen with badgeStatus
      // still 'ready' and badgeUrl still pointing at the first run's badge
      // for one frame, before this same effect re-fires and replaces it.
      // Clearing both as soon as this run stops being badge-eligible (on
      // restart) means the next run starts from 'idle', not a stale 'ready'.
      setBadgeStatus('idle');
      setBadgeUrl(null);
    };
    // showBadge only flips from false to true when a newly finished run
    // becomes eligible for a badge, and the values closed over here
    // (score, tier, answerResults...) are already current at that point,
    // so showBadge alone is the correct trigger for a single render per run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showBadge]);

  // Revoke the previous object URL whenever a new one replaces it, and on
  // unmount, so repeated runs never leak blob URLs.
  useEffect(() => {
    if (!badgeUrl) return undefined;
    return () => URL.revokeObjectURL(badgeUrl);
  }, [badgeUrl]);

  const getBadgeBlob = () => badgePromiseRef.current;

  // Silver and gold mean at least 80% correct. At that point the useful next
  // step is the certificate the Academy hands out, not another invitation to
  // read up on the topic, so the CTA leads with it.
  const showCertifiedCta = tier === 'gold' || tier === 'silver';

  const resetRunState = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsQuizComplete(false);
    setAnswerResults([]);
  };

  const handleAnswerSelect = (index) => {
    if (!isAnswered) {
      setSelectedAnswer(index);
    }
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    setIsAnswered(true);
    if (isCorrect) {
      setScore(score + 1);
    }
    const newResults = [...answerResults];
    newResults[currentQuestionIndex] = isCorrect;
    setAnswerResults(newResults);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < totalQuestions) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      // Recompute the miss list after every run (normal and practice),
      // that is what makes the mastery loop an actual loop.
      setMissedQuestions(questions.filter((_, i) => answerResults[i] === false));
      if (mode === 'normal' && isHubMode) {
        onRecord(score, totalQuestions);
      }
      setIsQuizComplete(true);
    }
  };

  const handleTryAgain = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    const newResults = [...answerResults];
    newResults[currentQuestionIndex] = undefined;
    setAnswerResults(newResults);
  };

  const handleRestartQuiz = () => {
    if (isHubMode) {
      // Hub quizzes resample so replays stay challenging (gold must be earned
      // on a fresh draw). Classic embeds keep their original question set,
      // matching the behavior this component always had.
      setQuestions(sampleQuestions(quizData, questionCount));
    }
    setMode('normal');
    setMissedQuestions([]);
    resetRunState();
  };

  const handlePracticeMistakes = () => {
    setQuestions(missedQuestions.map(shuffleOptions));
    setMode('practice');
    resetRunState();
  };

  if (!quizData || questions.length === 0) {
    return (
      <div className={styles.quizContainer}>
        <p className={styles.noData}>{translate({id: 'quiz.ui.noQuestions', message: 'No quiz questions available.'})}</p>
      </div>
    );
  }

  if (isQuizComplete) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const isPassing = percentage >= passingScore;
    const practiceCleared = isPractice && missedQuestions.length === 0;
    const showSuccess = isPractice ? practiceCleared : isPassing;
    // showBadge alone is not enough to hide the tier pill and score text:
    // when the badge is eligible but failed to render (badgeStatus ===
    // 'error'), nothing below shows it, so the text layout has to take
    // over instead of leaving the result screen with just a heading.
    const badgeVisible = showBadge && badgeStatus !== 'error';

    return (
      <div className={styles.quizContainer}>
        <div className={`${styles.resultCard} ${showSuccess ? styles.success : styles.failure}`}>
          <div className={styles.resultIcon}>
            {showSuccess ? <CheckIcon /> : <CrossIcon />}
          </div>
          <h2 className={styles.resultTitle}>
            {isPractice
              ? practiceCleared
                ? translate({id: 'quiz.ui.practiceCleared', message: 'All cleared!'})
                : translate({id: 'quiz.ui.practiceKeepGoing', message: 'Almost there!'})
              : isPassing
                ? translate({id: 'quiz.ui.greatJob', message: 'Great job!'})
                : translate({id: 'quiz.ui.keepLearning', message: 'Keep learning!'})}
          </h2>

          {/* Same segmented bar the quiz uses while answering questions,
              now showing the whole finished run at a glance. */}
          <div className={styles.progressBar} aria-hidden="true">
            {questions.map((_, index) => {
              const wasCorrect = answerResults[index] === true;
              return (
                <div
                  key={index}
                  className={`${styles.progressSegment} ${wasCorrect ? styles.correct : styles.incorrect}`}
                />
              );
            })}
          </div>

          {/* The badge below already carries the tier, so the pill only
              appears for the no-badge cases (practice, classic embeds, the
              learning tier, and a badge that failed to render), matching
              today's layout there. */}
          {isHubMode && !isPractice && !badgeVisible && (
            <div className={`${styles.tierBadge} ${styles[`tier_${tier}`]}`}>{tierLabel(tier)}</div>
          )}

          {!badgeVisible && (
            <div className={styles.scoreDisplay}>
              <span className={styles.scoreNumber}>{percentage}%</span>
              <span className={styles.scoreText}>
                {translate({id: 'quiz.ui.scoreText', message: 'You scored {score} out of {totalQuestions}'}, {score, totalQuestions})}
              </span>
            </div>
          )}

          {badgeVisible && (
            <div className={styles.badgeWrap}>
              {badgeStatus === 'ready' && badgeUrl ? (
                <img
                  src={badgeUrl}
                  alt={translate(
                    {id: 'quiz.ui.badgeAlt', message: '{tierLabel} badge for {quizTitle}: {score} out of {totalQuestions} correct'},
                    {tierLabel: tierLabel(tier), quizTitle: quizData.title, score, totalQuestions},
                  )}
                  className={styles.badgeImage}
                />
              ) : (
                <div className={styles.badgePlaceholder} aria-hidden="true" />
              )}
            </div>
          )}

          <div className={styles.resultActions}>
            {isHubMode && missedQuestions.length > 0 && (
              <button onClick={handlePracticeMistakes} className="button button--outline button--primary">
                {isPractice
                  ? translate({id: 'quiz.ui.practiceRemaining', message: 'Review remaining mistakes'})
                  : translate({id: 'quiz.ui.practiceMistakes', message: 'Review your mistakes'})}
              </button>
            )}
            <button onClick={handleRestartQuiz} className="button button--primary">
              {isPractice
                ? translate({id: 'quiz.ui.backToQuiz', message: 'Take the full quiz again'})
                : translate({id: 'quiz.ui.tryAgain', message: 'Try again'})}
            </button>
          </div>
          {showBadge && (
            <QuizShare
              quizTitle={quizData.title}
              results={answerResults}
              score={score}
              total={totalQuestions}
              tierKey={tier}
              tierLabel={tierLabel(tier)}
              getBadgeBlob={getBadgeBlob}
            />
          )}
          {isHubMode && !isPractice && academyCta && (
            <Link
              to={academyCta.href}
              className={styles.academyCta}
              aria-label={showCertifiedCta ? undefined : academyCta.ariaLabel}
            >
              {showCertifiedCta ? academyCta.certifiedLabel : academyCta.label}
            </Link>
          )}
        </div>
      </div>
    );
  }

  const isCorrect = isAnswered && selectedAnswer === currentQuestion.correctAnswer;
  const isIncorrect = isAnswered && selectedAnswer !== currentQuestion.correctAnswer;

  return (
    <div className={styles.quizContainer}>
      <div className={styles.quizHeader}>
        <h2 className={styles.quizTitle}>{quizData.title || 'Quiz'}</h2>
        {mode === 'practice' ? (
          <p className={styles.quizDescription}>
            {translate({id: 'quiz.ui.practiceIntro', message: 'Practice round: these are the questions you missed. This round does not change your score.'})}
          </p>
        ) : (
          quizData.description && <p className={styles.quizDescription}>{quizData.description}</p>
        )}
      </div>

      <div className={`${styles.questionCard} ${isCorrect ? styles.correct : ''} ${isIncorrect ? styles.incorrect : ''}`}>
        {isAnswered && (
          <div className={styles.statusMessage} role="status">
            <div className={styles.statusIcon}>{isCorrect ? <CheckIcon /> : <CrossIcon />}</div>
            {isCorrect ? translate({id: 'quiz.ui.correct', message: 'Correct!'}) : translate({id: 'quiz.ui.incorrect', message: 'Incorrect'})}
          </div>
        )}

        <div className={styles.progressBar}>
          {questions.map((_, index) => {
            const wasCorrect = answerResults[index] === true;
            const wasIncorrect = answerResults[index] === false;
            return (
              <div
                key={index}
                className={`${styles.progressSegment} ${
                  wasCorrect ? styles.correct :
                  wasIncorrect ? styles.incorrect :
                  index === currentQuestionIndex ? styles.active : ''
                }`}
              />
            );
          })}
        </div>

        <h3 className={styles.questionText}>{currentQuestion.question}</h3>

        <div className={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === currentQuestion.correctAnswer;
            const showAsCorrect = isAnswered && isCorrectOption;
            const showAsIncorrect = isAnswered && isSelected && !isCorrectOption;
            // After answering, keep the picked option visible and always reveal the
            // correct one, so a wrong pick teaches which answer was right.
            const shouldShow = !isAnswered || isSelected || isCorrectOption;
            if (!shouldShow) return null;
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
                aria-pressed={isSelected}
                className={`${styles.optionButton} ${
                  isSelected && !isAnswered ? styles.selected : ''
                } ${showAsCorrect ? styles.correctOption : ''} ${
                  showAsIncorrect ? styles.incorrectOption : ''
                }`}
              >
                <span className={styles.optionLabel}>{String.fromCharCode(65 + index)}</span>
                <span className={styles.optionText}>{option}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && currentQuestion.explanation && (
          <div className={styles.explanation}>
            <h4 className={styles.explanationTitle}>{translate({id: 'quiz.ui.explanation', message: 'Explanation'})}</h4>
            <p className={styles.explanationText}>{currentQuestion.explanation}</p>
            {currentQuestion.sourceUrl && (
              <Link to={currentQuestion.sourceUrl} className={styles.sourceLink} target="_blank" rel="noopener noreferrer">
                {translate({id: 'quiz.ui.learnMore', message: 'Learn more'})}
              </Link>
            )}
          </div>
        )}

        <div className={styles.actionButtons}>
          {!isAnswered ? (
            <button onClick={handleCheckAnswer} disabled={selectedAnswer === null} className="button button--primary">
              {translate({id: 'quiz.ui.checkAnswer', message: 'Check answer'})}
            </button>
          ) : (
            <>
              {isIncorrect && allowRetry && (
                <button onClick={handleTryAgain} className="button button--outline button--primary">
                  {translate({id: 'quiz.ui.tryAgain', message: 'Try again'})}
                </button>
              )}
              <button onClick={handleNextQuestion} className="button button--primary">
                {currentQuestionIndex + 1 < totalQuestions
                  ? translate({id: 'quiz.ui.nextQuestion', message: 'Next question'})
                  : translate({id: 'quiz.ui.finishQuiz', message: 'Finish quiz'})}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
