import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { BackButton } from "../../components/ui/BackButton";
import { Button } from "../../components/ui/Button";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { FeedbackPanel } from "../../components/ui/FeedbackPanel";
import { HeaderClock } from "../../components/ui/HeaderClock";
import { useElapsedTimer } from "../../hooks/useElapsedTimer";
import { useQuestion } from "../../hooks/useQuestion";
import { useScoreHistory } from "../../hooks/useScoreHistory";
import { NextQuestionButton } from "../../components/question/NextQuestionButton";
import styles from "./Part7Page.module.css";
import { PixelCheckIcon } from "../../components/ui/PixelCheckIcon";
import { ResultSummary } from "../../components/question/ResultSummary";

interface Passage {
  id: string;
  textType: string;
  title: string | null;
  content: string;
}
interface Question {
  id: string;
  type: string;
  stem: string;
  options: { A: string; B: string; C: string; D: string };
  correct: "A" | "B" | "C" | "D";
  explanation: string;
  passageRef: string;
}
interface ProblemData {
  setType: string;
  passages: Passage[];
  questions: Question[];
}

export function Part7Page() {
  const navigate = useNavigate();
  const { questionId = "" } = useParams<{ questionId: string }>();
  const { data, file, loading, error, loadById } =
    useQuestion<ProblemData>("toeic/part7");
  const { saveScore } = useScoreHistory();
  const {
    display,
    elapsedSeconds,
    running,
    start,
    stop,
    reset: resetTimer,
  } = useElapsedTimer();
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [graded, setGraded] = useState(false);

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

  const questions = data?.questions ?? [];
  const totalCorrect = questions.filter(
    (q) => selected[q.id] === q.correct,
  ).length;

  const handleSelect = (id: string, opt: string) => {
    if (!graded) setSelected((s) => ({ ...s, [id]: opt }));
  };
  const handleSubmit = () => {
    const sessionSeconds = stop();
    if (data) {
      const correct = data.questions.filter(
        (q) => selected[q.id] === q.correct,
      ).length;
      saveScore({
        taskId: "toeic/part7",
        file: file ?? undefined,
        correct: correct,
        total: data.questions.length,
        elapsedSeconds: sessionSeconds,
        responses: Object.entries(selected).map(([itemId, choice]) => ({
          itemId,
          choice,
        })),
      });
    }
    setGraded(true);
  };
  const handleBackToList = () => {
    resetTimer();
    setSelected({});
    setGraded(false);
    navigate("/toeic/part7");
  };

  return (
    <div>
      {(running || elapsedSeconds > 0) && (
        <HeaderClock display={display} running={running} />
      )}

      <SectionHeader
        title="Part 7: Reading Comprehension"
        backTo="/toeic"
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

      {data && !loading && hasValidQuestionId && (
        <>
          {graded && (
            <ResultSummary
              correct={totalCorrect}
              total={questions.length}
              actions={
                <>
                  <BackButton onClick={handleBackToList} variant="secondary" />
                  <NextQuestionButton taskId="toeic/part7" />
                </>
              }
            />
          )}

          <div className={styles.passages}>
            {data.passages.map((p, i) => (
              <div key={p.id} className={styles.passageCard}>
                {data.passages.length > 1 && (
                  <div className={styles.passageMeta}>
                    <span className={styles.passageNum}>Passage {i + 1}</span>
                  </div>
                )}
                {p.title && <h3 className={styles.passageTitle}>{p.title}</h3>}
                <p className={styles.passageText}>{p.content}</p>
              </div>
            ))}
          </div>

          <div className={styles.questions}>
            {questions.map((q, idx) => {
              const sel = selected[q.id];
              return (
                <div key={q.id} className={styles.qBlock}>
                  <div className={styles.qHeader}>
                    <span className="doc-item-num">{idx + 1}</span>
                  </div>
                  <p className={styles.stem}>{q.stem}</p>
                  <div className={styles.options}>
                    {(["A", "B", "C", "D"] as const).map((opt) => (
                      <button
                        key={opt}
                        className={[
                          "doc-option",
                          sel === opt ? "doc-option-selected" : "",
                          graded && opt === q.correct
                            ? "doc-option-correct"
                            : "",
                          graded && sel === opt && opt !== q.correct
                            ? "doc-option-wrong"
                            : "",
                        ].join(" ")}
                        onClick={() => handleSelect(q.id, opt)}
                      >
                        <span className="doc-option-label">{opt}</span>
                        {q.options[opt]}
                      </button>
                    ))}
                  </div>
                  {graded && (
                    <FeedbackPanel
                      correct={sel === q.correct}
                      explanation={q.explanation}
                      correctAnswer={`(${q.correct}) ${q.options[q.correct]}`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {!graded && (
            <div className={styles.resultInline}>
              <div className={styles.resultActions}>
                <Button onClick={handleSubmit} size="lg">
                  Submit
                  <PixelCheckIcon />
                </Button>
                <NextQuestionButton
                  taskId="toeic/part7"
                  variant="secondary"
                  size="lg"
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
