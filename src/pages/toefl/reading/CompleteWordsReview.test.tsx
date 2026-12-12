import { render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CompleteWordsReview } from "./CompleteWordsReview";
import type { CompleteWordsItem } from "./completeWords";

const items: CompleteWordsItem[] = [
  {
    index: 0,
    hint: "th",
    answer: "they",
    explanation:
      "The subject is plural, so the pronoun must be plural. The fits the hint but leaves the verb without a subject.",
  },
  {
    index: 1,
    hint: "ca",
    answer: "calls",
    explanation:
      "The subject is plural and the verb follows the subject, so the plural form is needed.",
  },
];

const plainItems: CompleteWordsItem[] = items.map(
  ({ index, hint, answer }) => ({
    index,
    hint,
    answer,
  }),
);

describe("CompleteWordsReview", () => {
  it("shows the passage context, the two-pass method, and each explanation", () => {
    const { container } = render(
      <CompleteWordsReview
        items={items}
        context="The paragraph explains how bats use echoes to navigate."
        walkthrough={[
          {
            label: "First pass",
            text: "Fill the grammar words first.",
          },
          {
            label: "Second pass",
            text: "Use the meaning to decide the remaining blanks.",
          },
        ]}
        background={{
          title: "Echoes in the dark",
          text: "Bats can detect objects as thin as a human hair.",
        }}
      />,
    );
    const review = within(container);

    expect(review.getByText("Passage context")).toBeTruthy();
    expect(
      review.getByText(
        "The paragraph explains how bats use echoes to navigate.",
      ),
    ).toBeTruthy();
    expect(review.getByText("How to get there")).toBeTruthy();
    expect(review.getByText("First pass")).toBeTruthy();
    expect(review.getByText("Second pass")).toBeTruthy();
    expect(review.getByText("Why each word fits")).toBeTruthy();
    expect(review.getByText("they")).toBeTruthy();
    expect(
      review.getByText(
        "The subject is plural, so the pronoun must be plural. The fits the hint but leaves the verb without a subject.",
      ),
    ).toBeTruthy();
    expect(review.getByText("calls")).toBeTruthy();
    expect(review.getByText("Background")).toBeTruthy();
    expect(review.getByText("Echoes in the dark")).toBeTruthy();
    expect(
      review.getByText("Bats can detect objects as thin as a human hair."),
    ).toBeTruthy();
  });

  it("renders nothing when the file has no review material", () => {
    const { container } = render(<CompleteWordsReview items={plainItems} />);
    expect(container.textContent).toBe("");
  });
});
