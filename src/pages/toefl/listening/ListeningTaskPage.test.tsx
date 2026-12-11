import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AnnouncementPage,
  ConversationPage,
  LecturePage,
} from "./ListeningTaskPage";

let lastProps: Record<string, unknown> = {};

vi.mock("../../../components/question/ListeningTaskBase", () => ({
  ListeningTaskBase: (props: Record<string, unknown>) => {
    lastProps = props;
    return <div data-testid="listening-task-base">{JSON.stringify(props)}</div>;
  },
}));

describe("ListeningTaskPage wrappers", () => {
  it("passes the expected props to each TOEFL listening wrapper", () => {
    const { rerender } = render(<ConversationPage />);
    expect(screen.getByTestId("listening-task-base").textContent).toContain(
      '"taskId":"toefl/listening/conversation"',
    );
    expect(screen.getByTestId("listening-task-base").textContent).toContain(
      '"showSpeedControl":true',
    );

    rerender(<LecturePage />);
    expect(screen.getByTestId("listening-task-base").textContent).toContain(
      '"taskId":"toefl/listening/lecture"',
    );

    rerender(<AnnouncementPage />);
    expect(screen.getByTestId("listening-task-base").textContent).toContain(
      '"taskId":"toefl/listening/announcement"',
    );
  });

  it("says whether a talk is in a class or on a podcast", () => {
    render(<LecturePage />);
    const prompt = lastProps.listenPrompt as (data: object) => string;
    const base = { title: "t", audioSegments: [] };
    expect(prompt({ ...base, subject: "biology" })).toBe(
      "Listen to a talk in a biology class.",
    );
    expect(prompt({ ...base, subject: "business", format: "podcast" })).toBe(
      "Listen to a talk on a business podcast.",
    );
    expect(prompt(base)).toBe("Listen to an academic talk.");
  });

  it("says where an announcement is heard, as the test does", () => {
    render(<AnnouncementPage />);
    const prompt = lastProps.listenPrompt as (data: object) => string;
    const base = { title: "t", audioSegments: [] };
    expect(prompt({ ...base, setting: "in a classroom" })).toBe(
      "Listen to an announcement in a classroom.",
    );
    expect(prompt(base)).toBe("Listen to an announcement.");
  });
});
