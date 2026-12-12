import { Fragment, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  useQuestionId,
  useTrialItem,
  useTrialTimeout,
} from "../../../hooks/useTrialItem";
import { SectionHeader } from "../../../components/layout/SectionHeader";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { HeaderClock } from "../../../components/ui/HeaderClock";
import { useElapsedTimer } from "../../../hooks/useElapsedTimer";
import { useQuestion } from "../../../hooks/useQuestion";
import { useScoreHistory } from "../../../hooks/useScoreHistory";
import { NextQuestionButton } from "../../../components/question/NextQuestionButton";
import type {
  QuestionBackground,
  WalkthroughStep,
} from "../../../lib/questionFeedback";
import styles from "./ReadAcademicPage.module.css";
import {
  ChoiceQuestionCard,
  QuestionNav,
  SplitView,
} from "../../../components/question/QuestionStepper";
import { ResultSummary } from "../../../components/question/ResultSummary";

interface Question {
  id: string;
  type: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  walkthrough?: WalkthroughStep[];
  background?: QuestionBackground;
}

interface ProblemData {
  passage: string;
  title: string;
  questions: Question[];
}

export function ReadAcademicPage() {
  const navigate = useNavigate();
  const questionId = useQuestionId();
  const { data, file, loading, error, loadById } = useQuestion<ProblemData>(
    "toefl/reading/academic",
  );
  const { saveScore } = useScoreHistory();
  const trial = useTrialItem();
  const {
    display,
    elapsedSeconds,
    running,
    start,
    stop,
    reset: resetTimer,
  } = useElapsedTimer();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [graded, setGraded] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasValidQuestionId = questionId !== "";

  useEffect(() => {
    if (!hasValidQuestionId) return;
    loadById(questionId);
  }, [hasValidQuestionId, loadById, questionId]);

  useEffect(() => {
    if (data && !loading && !graded && !running && elapsedSeconds === 0) {
      start();
    }
  }, [data, loading, graded, running, elapsedSeconds, start]);

  const handleBackToList = () => {
    resetTimer();
    navigate("/toefl/reading/academic");
  };

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (!graded) setAnswers((s) => ({ ...s, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    const sessionSeconds = stop();
    if (data) {
      const s = data.questions.filter(
        (q) => answers[q.id] === q.correctIndex,
      ).length;
      const saved = saveScore({
        taskId: "toefl/reading/academic",
        file: file ?? undefined,
        correct: s,
        total: data.questions.length,
        elapsedSeconds: sessionSeconds,
        responses: Object.entries(answers).map(([itemId, choice]) => ({
          itemId,
          choice,
        })),
      });
      trial?.complete(saved);
    }
    setGraded(true);
    setCurrentIndex(0);
    window.scrollTo({ top: 0 });
  };
  useTrialTimeout(handleSubmit);

  const totalQ = data?.questions.length ?? 0;
  const current = data?.questions[Math.min(currentIndex, totalQ - 1)];
  const paragraphs = (data?.passage ?? "")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const totalAnswered = Object.keys(answers).length;

  // An insertSentence question's four ■ spots show, lettered A-D, only
  // while that question is on screen, as on the real test.
  const inserting = current?.type === "insertSentence";
  let marker = 0;
  const renderParagraph = (p: string) =>
    p.split("■").map((part, j) =>
      j === 0 ? (
        part
      ) : (
        <Fragment key={j}>
          {inserting && (
            <strong className={styles.marker}>
              ■ ({String.fromCharCode(65 + marker++)})
            </strong>
          )}
          {part}
        </Fragment>
      ),
    );

  const score = data
    ? data.questions.filter((q) => answers[q.id] === q.correctIndex).length
    : 0;

  return (
    <div>
      {(running || elapsedSeconds > 0) && (
        <HeaderClock display={display} running={running} />
      )}

      <SectionHeader
        title="Read an Academic Passage"
        subtitle="Read the academic passage and answer all questions."
        backTo="/toefl"
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={handleBackToList}
            disabled={loading}
          >
            All questions
          </Button>
        }
      />

      {loading && <LoadingSpinner message="Loading question..." />}
      {error && (
        <div className="notice-error">
          <p>{error}</p>
        </div>
      )}
      {!hasValidQuestionId && (
        <div className="notice-error">
          <p>Invalid question ID in URL.</p>
        </div>
      )}

      {data && !loading && hasValidQuestionId && current && (
        <>
          {graded && (
            <ResultSummary
              correct={score}
              total={totalQ}
              actions={
                <>
                  <BackButton onClick={handleBackToList} variant="secondary" />
                  <NextQuestionButton taskId="toefl/reading/academic" />
                </>
              }
            />
          )}

          <SplitView
            left={
              <article className={styles.passageCard}>
                <h2 className={styles.passageTitle}>{data.title}</h2>
                {paragraphs.map((p, i) => (
                  <p key={i} className={styles.passage}>
                    {renderParagraph(p)}
                  </p>
                ))}
              </article>
            }
            right={
              <ChoiceQuestionCard
                key={current.id}
                question={current}
                index={currentIndex}
                selected={answers[current.id]}
                graded={graded}
                onSelect={handleSelect}
              />
            }
          />

          <QuestionNav
            groups={[data.questions]}
            answers={answers}
            currentIndex={currentIndex}
            graded={graded}
            onGo={(i) => setCurrentIndex(Math.max(0, Math.min(i, totalQ - 1)))}
            onSubmit={handleSubmit}
          />

          {!graded && (
            <div className={styles.submitRow}>
              {totalAnswered < totalQ && (
                <span className={styles.unanswered}>
                  {totalQ - totalAnswered} unanswered
                </span>
              )}
              <NextQuestionButton
                taskId="toefl/reading/academic"
                variant="ghost"
                size="sm"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
