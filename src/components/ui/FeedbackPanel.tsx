import type {
  QuestionBackground,
  WalkthroughStep,
} from "../../lib/questionFeedback";
import { BackgroundNote } from "./BackgroundNote";
import styles from "./FeedbackPanel.module.css";

interface FeedbackPanelProps {
  correct: boolean;
  explanation: string;
  correctAnswer?: string;
  /** Ordered reasoning path: find the evidence, then eliminate the traps. */
  walkthrough?: WalkthroughStep[];
  /** Optional context for the topic, shown collapsed. */
  background?: QuestionBackground;
}

export function FeedbackPanel({
  correct,
  explanation,
  correctAnswer,
  walkthrough,
  background,
}: FeedbackPanelProps) {
  return (
    <div
      className={[
        styles.panel,
        correct ? styles.correct : styles.incorrect,
      ].join(" ")}
    >
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          {correct ? "✓" : "×"}
        </span>
        <span className={styles.status}>
          {correct ? "Marked correct" : "Marked incorrect"}
        </span>
      </div>
      {!correct && correctAnswer && (
        <p className={styles.correctAnswer}>
          Official response: <strong>{correctAnswer}</strong>
        </p>
      )}
      <p className={styles.explanation}>{explanation}</p>
      {walkthrough && walkthrough.length > 0 && (
        <div className={styles.walkthrough}>
          <p className={styles.sectionLabel}>How to get there</p>
          <ol className={styles.steps}>
            {walkthrough.map((step, i) => (
              <li key={i} className={styles.step}>
                {step.label && (
                  <span className={styles.stepLabel}>{step.label}</span>
                )}
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
      {background && (
        <BackgroundNote title={background.title} text={background.text} />
      )}
    </div>
  );
}
