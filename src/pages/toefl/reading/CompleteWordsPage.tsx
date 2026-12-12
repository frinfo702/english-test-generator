import { useEffect, useRef, useState } from "react";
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
import { findAnswerPosition, getExpectedSuffix } from "./completeWords";
import type { CompleteWordsData } from "./completeWords";
import { CompleteWordsReview } from "./CompleteWordsReview";
import styles from "./CompleteWordsPage.module.css";
import { PixelCheckIcon } from "../../../components/ui/PixelCheckIcon";
import { ResultSummary } from "../../../components/question/ResultSummary";

const TASK_ID = "toefl/reading/complete-words";

export function CompleteWordsPage() {
  const navigate = useNavigate();
  const questionId = useQuestionId();
  const { data, file, loading, error, loadById } =
    useQuestion<CompleteWordsData>(TASK_ID);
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
  const [answers, setAnswers] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<{ correct: number; total: number } | null>(
    null,
  );
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const hasValidQuestionId = questionId !== "";

  useEffect(() => {
    if (!hasValidQuestionId) return;
    loadById(questionId);
  }, [hasValidQuestionId, loadById, questionId]);

  useEffect(() => {
    if (data) {
      setAnswers(data.items.map(() => ""));
      setSubmitted(false);
      setScore(null);
      setFocusedIdx(null);
      inputRefs.current = [];
    }
  }, [data]);

  useEffect(() => {
    if (data && !loading && !submitted && !running && elapsedSeconds === 0) {
      start();
    }
  }, [data, loading, submitted, running, elapsedSeconds, start]);

  const findNextBlank = (fromIdx: number): number | null => {
    for (let i = fromIdx + 1; i < (data?.items.length ?? 0); i++) {
      if (getExpectedSuffix(data!.items[i]).length > 0) return i;
    }
    return null;
  };

  const findPrevBlank = (fromIdx: number): number | null => {
    for (let i = fromIdx - 1; i >= 0; i--) {
      if (getExpectedSuffix(data!.items[i]).length > 0) return i;
    }
    return null;
  };

  const handleSubmit = () => {
    if (!data) return;
    const sessionSeconds = stop();
    let correct = 0;
    data.items.forEach((item, i) => {
      const expectedSuffix = getExpectedSuffix(item);
      if (answers[i].toLowerCase() === expectedSuffix.toLowerCase()) correct++;
    });
    setScore({ correct, total: data.items.length });
    setSubmitted(true);
    setFocusedIdx(null);
    const saved = saveScore({
      taskId: TASK_ID,
      file: file ?? undefined,
      correct: correct,
      total: data.items.length,
      elapsedSeconds: sessionSeconds,
      responses: data.items.map((item, i) => ({
        itemId: String(item.index),
        text: answers[i],
      })),
    });
    trial?.complete(saved);
  };
  useTrialTimeout(handleSubmit);

  const handleBackToList = () => {
    resetTimer();
    navigate(`/${TASK_ID}`);
  };

  const handleAnswerChange = (idx: number, value: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (!data) return;
    const expectedLen = getExpectedSuffix(data.items[idx]).length;
    if (expectedLen === 0) return;

    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const nextIdx = findNextBlank(idx);
      if (nextIdx !== null) {
        setFocusedIdx(nextIdx);
        requestAnimationFrame(() => {
          inputRefs.current[nextIdx]?.focus();
          inputRefs.current[nextIdx]?.setSelectionRange(
            answers[nextIdx]?.length ?? 0,
            answers[nextIdx]?.length ?? 0,
          );
        });
      }
    } else if (e.key === "Tab" && e.shiftKey) {
      e.preventDefault();
      const prevIdx = findPrevBlank(idx);
      if (prevIdx !== null) {
        setFocusedIdx(prevIdx);
        requestAnimationFrame(() => {
          inputRefs.current[prevIdx]?.focus();
          inputRefs.current[prevIdx]?.setSelectionRange(
            answers[prevIdx]?.length ?? 0,
            answers[prevIdx]?.length ?? 0,
          );
        });
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const nextIdx = findNextBlank(idx);
      if (nextIdx !== null) {
        setFocusedIdx(nextIdx);
        requestAnimationFrame(() => {
          inputRefs.current[nextIdx]?.focus();
          inputRefs.current[nextIdx]?.setSelectionRange(
            answers[nextIdx]?.length ?? 0,
            answers[nextIdx]?.length ?? 0,
          );
        });
      }
    }
  };

  const renderParagraph = () => {
    if (!data) return null;
    const text = data.paragraph;
    const parts: React.ReactNode[] = [];
    const usedStarts = new Set<number>();
    let lastIndex = 0;

    for (const [itemIdx, item] of data.items.entries()) {
      const answer = item.answer.trim();
      const pos = findAnswerPosition(text, answer, lastIndex, usedStarts);
      if (pos === -1) {
        console.warn(`Could not locate answer in paragraph: ${answer}`);
        continue;
      }

      usedStarts.add(pos);
      const expectedSuffix = getExpectedSuffix(item);
      const userInput = answers[itemIdx] ?? "";
      const isCorrect =
        submitted && userInput.toLowerCase() === expectedSuffix.toLowerCase();
      const isWrong = submitted && !isCorrect;
      const isFocused = focusedIdx === itemIdx;
      const isIncomplete = userInput.length < expectedSuffix.length;

      parts.push(<span key={`t${itemIdx}`}>{text.slice(lastIndex, pos)}</span>);

      if (expectedSuffix.length > 0) {
        parts.push(
          <span
            key={`inp${itemIdx}`}
            className={[
              styles.blankWrapper,
              isFocused ? styles.blankFocused : "",
              isIncomplete ? styles.blankIncomplete : styles.blankComplete,
              submitted
                ? isCorrect
                  ? styles.blankCorrect
                  : styles.blankWrong
                : "",
            ].join(" ")}
            onClick={() => {
              if (!submitted) inputRefs.current[itemIdx]?.focus();
            }}
          >
            <span className={styles.hint}>{item.hint}</span>
            {/* One cell per hidden letter: Inter is proportional, so a
                fixed-width dashed underline never lines up with the text. */}
            <span className={styles.cells}>
              {Array.from(expectedSuffix, (_, c) => (
                <span
                  key={c}
                  className={[
                    styles.cell,
                    isFocused && c === userInput.length
                      ? styles.cellActive
                      : "",
                    isFocused &&
                    !isIncomplete &&
                    c === expectedSuffix.length - 1
                      ? styles.caretAfter
                      : "",
                  ].join(" ")}
                >
                  {/* An empty inline-block sits on its bottom edge, a
                      filled one on its text: keep text in every cell. */}
                  {userInput[c] ?? "\u00a0"}
                </span>
              ))}
              <input
                ref={(el) => {
                  inputRefs.current[itemIdx] = el;
                }}
                className={styles.blankInput}
                value={userInput}
                onChange={(e) =>
                  handleAnswerChange(
                    itemIdx,
                    e.target.value
                      .replace(/\s/g, "")
                      .slice(0, expectedSuffix.length),
                  )
                }
                onFocus={() => setFocusedIdx(itemIdx)}
                onBlur={() => setFocusedIdx(null)}
                onKeyDown={(e) => handleKeyDown(itemIdx, e)}
                maxLength={expectedSuffix.length}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                disabled={submitted}
                aria-label={`Blank ${itemIdx + 1}, ${expectedSuffix.length} letters`}
              />
            </span>
          </span>,
        );
        if (isWrong) {
          parts.push(
            <span key={`hint${itemIdx}`} className={styles.correctHint}>
              {item.answer}
            </span>,
          );
        }
      } else {
        parts.push(
          <span key={`inp${itemIdx}`} className={styles.hint}>
            {item.hint}
          </span>,
        );
      }

      lastIndex = pos + answer.length;
    }

    parts.push(<span key="tail">{text.slice(lastIndex)}</span>);
    return parts;
  };

  return (
    <div>
      {(running || elapsedSeconds > 0) && (
        <HeaderClock display={display} running={running} />
      )}

      <SectionHeader
        title="Complete the Words"
        subtitle="Type only the missing continuation after the visible prefix. Tab / Enter to move between blanks."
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

      {data && !loading && hasValidQuestionId && (
        <>
          <div className={styles.paragraph}>{renderParagraph()}</div>

          {!submitted ? (
            <div className={styles.actions}>
              <Button onClick={handleSubmit}>
                {trial ? "Next" : "Check answers"}
                <PixelCheckIcon />
              </Button>
              <NextQuestionButton taskId={TASK_ID} variant="secondary" />
            </div>
          ) : (
            <>
              <ResultSummary
                correct={score?.correct ?? 0}
                total={score?.total ?? 0}
                actions={
                  <>
                    <BackButton
                      onClick={handleBackToList}
                      variant="secondary"
                    />
                    <NextQuestionButton taskId={TASK_ID} />
                  </>
                }
              />
              <CompleteWordsReview
                items={data.items}
                context={data.context}
                walkthrough={data.walkthrough}
                background={data.background}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}
