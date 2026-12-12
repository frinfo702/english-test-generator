import { BackgroundNote } from "../../../components/ui/BackgroundNote";
import type {
  QuestionBackground,
  WalkthroughStep,
} from "../../../lib/questionFeedback";
import type { CompleteWordsItem } from "./completeWords";
import styles from "./CompleteWordsReview.module.css";

interface CompleteWordsReviewProps {
  items: CompleteWordsItem[];
  context?: string;
  walkthrough?: WalkthroughStep[];
  background?: QuestionBackground;
}

/**
 * The review that opens once the set is checked: what the passage was about,
 * how to work through the blanks, why each blank takes the word it does, and
 * a background note that is not needed to pass the task.
 */
export function CompleteWordsReview({
  items,
  context,
  walkthrough,
  background,
}: CompleteWordsReviewProps) {
  const notes = items.filter((item) => item.explanation?.trim());

  if (!context && !walkthrough?.length && notes.length === 0 && !background) {
    return null;
  }

  return (
    <section className={styles.review} aria-label="Answer explanations">
      {context && (
        <div className={styles.block}>
          <p className={`micro-label ${styles.heading}`}>Passage context</p>
          <p className={styles.gist}>{context}</p>
        </div>
      )}

      {walkthrough && walkthrough.length > 0 && (
        <div className={styles.block}>
          <p className={`micro-label ${styles.heading}`}>How to get there</p>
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

      {notes.length > 0 && (
        <div className={styles.block}>
          <p className={`micro-label ${styles.heading}`}>Why each word fits</p>
          <ol className={styles.list}>
            {notes.map((item) => (
              <li key={item.index} className={styles.item}>
                <p className={styles.answerRow}>
                  <span className={styles.num}>{item.index + 1}</span>
                  <span className={styles.answer}>{item.answer}</span>
                </p>
                <p className={styles.why}>{item.explanation}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {background && (
        <BackgroundNote title={background.title} text={background.text} />
      )}
    </section>
  );
}
