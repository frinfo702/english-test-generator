import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppShell } from "./AppShell";
import { SectionHeader } from "./SectionHeader";

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
}

beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

afterEach(() => {
  cleanup();
});

describe("layout components", () => {
  it("renders SectionHeader and navigates back", () => {
    render(
      <MemoryRouter initialEntries={["/current"]}>
        <Routes>
          <Route
            path="*"
            element={
              <>
                <SectionHeader
                  title="Practice"
                  subtitle="Keep going"
                  backTo="/menu"
                />
                <LocationProbe />
              </>
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Practice")).toBeTruthy();
    expect(screen.getByText("Keep going")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Go back" }));
    expect(screen.getByTestId("location").textContent).toBe("/menu");
  });

  it("renders AppShell nav and handles the dashboard shortcut", () => {
    render(
      <MemoryRouter initialEntries={["/toeic"]}>
        <Routes>
          <Route
            path="*"
            element={
              <AppShell>
                <div>Page body</div>
                <LocationProbe />
              </AppShell>
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Page body")).toBeTruthy();
    // TOEIC sits under Practice, so Practice is the active tab.
    expect(
      screen
        .getByRole("link", { name: /^Practice/ })
        .getAttribute("aria-current"),
    ).toBe("page");
    // Pages that aren't built yet are listed but not linked.
    expect(screen.queryByRole("link", { name: /Lessons/ })).toBeNull();
    expect(screen.getByText("Lessons")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Dashboard/i })).toBeTruthy();

    fireEvent.keyDown(window, { key: "d", ctrlKey: true });
    expect(screen.getByTestId("location").textContent).toBe("/dashboard");

    fireEvent.keyDown(window, { key: "®", code: "KeyR", altKey: true });
    expect(screen.getByTestId("location").textContent).toBe("/review");
  });
});
