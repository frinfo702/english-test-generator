import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BackButton } from "./BackButton";
import { BackgroundNote } from "./BackgroundNote";
import { Button } from "./Button";
import { CardStack } from "./CardStack";
import { FeedbackPanel } from "./FeedbackPanel";
import { HeaderClock } from "./HeaderClock";
import { GradingRequestPanel } from "./GradingRequestPanel";
import { LoadingSpinner } from "./LoadingSpinner";
import { ProgressBar } from "./ProgressBar";
import { SpeedControl } from "./SpeedControl";
import { ThemeToggle } from "./ThemeToggle";
import { PixelTimer } from "./PixelTimer";

describe("ui components", () => {
  it("renders BackButton as an arrow with an accessible label", () => {
    const onClick = vi.fn();
    render(<BackButton onClick={onClick} size="lg" />);

    const button = screen.getByRole("button", {
      name: "Back to question list",
    });
    expect(button.getAttribute("aria-label")).toBe("Back to question list");
    expect(button.className).toContain("lg");

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders Button props through to the DOM", () => {
    render(
      <Button variant="danger" size="lg" className="extra" disabled>
        Delete
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Delete" });
    expect(button).toBeTruthy();
    expect(button).toHaveProperty("disabled", true);
    expect(button.className).toContain("extra");
  });

  it("renders PixelTimer digits and turns urgent in the last 10 seconds", () => {
    const { rerender, unmount } = render(
      <PixelTimer seconds={45} total={45} />,
    );
    const timer = screen.getByRole("timer", { name: "45 seconds left" });
    expect(screen.getByText("0:45")).toBeTruthy();
    const calm = timer.className;

    rerender(<PixelTimer seconds={9} total={45} />);

    expect(screen.getByText("0:09")).toBeTruthy();
    expect(screen.getByRole("timer").className).not.toBe(calm);
    unmount();
  });

  it("renders ProgressBar label, count, and fill width", () => {
    const { container, rerender } = render(
      <ProgressBar current={5} total={10} label="Accuracy" />,
    );

    expect(screen.getByText("Accuracy")).toBeTruthy();
    expect(screen.getByText("5/10")).toBeTruthy();
    expect(
      container.querySelector("div[style]")?.getAttribute("style"),
    ).toContain("width: 50%");

    rerender(<ProgressBar current={3} total={0} />);
    expect(
      container.querySelector("div[style]")?.getAttribute("style"),
    ).toContain("width: 0%");
  });

  it("shows the default and custom spinner messages", () => {
    const { rerender } = render(<LoadingSpinner />);
    expect(screen.getByText("Generating question...")).toBeTruthy();

    rerender(<LoadingSpinner message="Loading question list..." />);
    expect(screen.getByText("Loading question list...")).toBeTruthy();
  });

  it("renders FeedbackPanel states", () => {
    const { rerender } = render(
      <FeedbackPanel correct explanation="Nice work" />,
    );
    expect(screen.getByText("Marked correct")).toBeTruthy();
    expect(screen.getByText("Nice work")).toBeTruthy();

    rerender(
      <FeedbackPanel
        correct={false}
        explanation="Review this point"
        correctAnswer="B"
      />,
    );
    expect(screen.getByText("Marked incorrect")).toBeTruthy();
    expect(screen.getByText(/Official response:/)).toBeTruthy();
    expect(screen.getByText("B")).toBeTruthy();
  });

  it("adds a reasoning path and a collapsed background note", () => {
    const { container } = render(
      <FeedbackPanel
        correct={false}
        explanation="The date is in the first line."
        walkthrough={[
          { label: "Find the evidence", text: "Read the first line." },
          { text: "The other options name a different date." },
        ]}
        background={{
          title: "Why hours change",
          text: "Holiday schedules often differ from normal opening hours.",
        }}
      />,
    );
    const panel = within(container);

    expect(panel.getByText("How to get there")).toBeTruthy();
    expect(panel.getByText("Find the evidence")).toBeTruthy();
    expect(panel.getByText("Background")).toBeTruthy();
    expect(panel.getByText("Why hours change")).toBeTruthy();
    expect(
      panel.getByText(
        "Holiday schedules often differ from normal opening hours.",
      ),
    ).toBeTruthy();
    expect(container.querySelector("details")?.open).toBe(false);
  });

  it("renders a background note with an optional title", () => {
    const { container } = render(
      <BackgroundNote
        title="A swimming furnace"
        text="Sea otters burn energy quickly and eat often."
      />,
    );
    const note = within(container);

    expect(note.getByText("Background")).toBeTruthy();
    expect(note.getByText("A swimming furnace")).toBeTruthy();
    expect(
      note.getByText("Sea otters burn energy quickly and eat often."),
    ).toBeTruthy();
  });

  it("renders and updates GradingRequestPanel branches", () => {
    const onCopy = vi.fn();
    const { container, rerender } = render(
      <GradingRequestPanel
        saving={false}
        error={null}
        message={null}
        copied={false}
        onCopy={onCopy}
      />,
    );

    expect(container.textContent).toBe("");

    rerender(
      <GradingRequestPanel
        saving
        error="Copy failed"
        message="Grade me"
        copied={false}
        onCopy={onCopy}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Copy Text" }));
    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Saving your response locally...")).toBeTruthy();
    expect(screen.getByText("Copy failed")).toBeTruthy();
    expect(screen.getByText("Grade me")).toBeTruthy();

    rerender(
      <GradingRequestPanel
        saving={false}
        error={null}
        message="Grade me"
        copied
        onCopy={onCopy}
      />,
    );
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
  });

  it("lets the user change playback speed from presets and slider", () => {
    const onChange = vi.fn();
    render(
      <SpeedControl
        playbackRate={1}
        onChange={onChange}
        showSlider
        min={0.8}
        max={1.4}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Fast" }));
    expect(onChange).toHaveBeenCalledWith(1.2);

    fireEvent.change(screen.getByRole("slider"), {
      target: { value: "1.4" },
    });
    expect(onChange).toHaveBeenCalledWith(1.4);
  });

  it("renders HeaderClock as a live timer", () => {
    render(<HeaderClock display="03:21" running={false} />);

    expect(screen.getByRole("timer").textContent).toContain("TIME");
    expect(screen.getByRole("timer").textContent).toContain("03:21");
  });

  it("swaps the front card when CardStack moves to another item", () => {
    const { rerender } = render(
      <CardStack index={0} total={3}>
        <p>Sentence one</p>
      </CardStack>,
    );
    expect(screen.getByText("Sentence one")).toBeTruthy();

    rerender(
      <CardStack index={1} total={3}>
        <p>Sentence two</p>
      </CardStack>,
    );
    expect(screen.getByText("Sentence two")).toBeTruthy();
    expect(screen.queryByText("Sentence one")).toBeNull();
  });

  it("toggles the document theme from the switch", () => {
    document.documentElement.removeAttribute("data-theme");
    render(<ThemeToggle />);

    const toggle = screen.getByRole("switch", { name: "Dark mode" });
    expect(toggle.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    document.documentElement.removeAttribute("data-theme");
    localStorage.clear();
  });
});
