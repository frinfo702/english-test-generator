/** One step in the reasoning path from the question to the answer. */
export interface WalkthroughStep {
  /** Short stage name, e.g. "Find the evidence" or "First pass". */
  label?: string;
  text: string;
}

/** Optional context that makes the topic more interesting, not needed to answer. */
export interface QuestionBackground {
  title?: string;
  text: string;
}
