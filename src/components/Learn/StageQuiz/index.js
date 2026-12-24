import React, { useMemo } from "react";
import QuizModal from "@site/src/components/QuizModal";
import { getQuizCatalog } from "@site/src/data/quiz/catalog";
import styles from "./styles.module.css";

// One quiz id gives that quiz as is. Several ids give one quiz drawn from
// all of their questions, titled with the button label.
function buildQuizData(quizIds, label) {
  const catalog = getQuizCatalog();
  const quizzes = quizIds
    .map((id) => catalog.find((entry) => entry.id === id))
    .filter(Boolean)
    .map((entry) => entry.getData());
  if (quizzes.length === 0) return null;
  if (quizzes.length === 1) return quizzes[0];
  return {
    id: quizzes.map((quiz) => quiz.id).join("-"),
    title: label,
    questions: quizzes.flatMap((quiz) => quiz.questions),
  };
}

/**
 * Quiz button for a stage on /learn, with a caption below it. The button
 * opens the stage's quiz from the quiz catalog in a modal, five questions
 * per run.
 *
 * @param {object} props
 * @param {string[]} props.quizIds Quiz ids from src/data/quiz/catalog.js. Several ids are merged into one run.
 * @param {React.ReactNode} props.label Button label, also the title of a merged quiz.
 * @param {React.ReactNode} [props.caption] Line below the button.
 */
export default function StageQuiz({ quizIds, label, caption }) {
  const quizData = useMemo(() => buildQuizData(quizIds, label), [quizIds, label]);
  if (!quizData) return null;
  return (
    <div className={styles.quiz}>
      <QuizModal quizData={quizData} buttonText={label} buttonClassName="button button--primary" />
      {caption && <p className={styles.caption}>{caption}</p>}
    </div>
  );
}
