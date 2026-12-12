import type { QuestionBackground } from "../../lib/questionFeedback";
import styles from "./BackgroundNote.module.css";

interface BackgroundNoteProps extends QuestionBackground {
  /** Heading; defaults to "Background". */
  label?: string;
}

/**
 * Context that is interesting but not needed to answer. Collapsed by default
 * so it never competes with the answer explanation above it.
 */
export function BackgroundNote({
  title,
  text,
  label = "Background",
}: BackgroundNoteProps) {
  return (
    <details className={styles.note}>
      <summary className={styles.summary}>{label}</summary>
      {title && <p className={styles.title}>{title}</p>}
      <p className={styles.text}>{text}</p>
    </details>
  );
}
