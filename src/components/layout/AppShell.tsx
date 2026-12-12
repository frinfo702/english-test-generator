import { Fragment, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PixelArt } from "../pixel/PixelArt";
import { POODLE_BODY } from "../pixel/poodleSprite";
import { LegacyHistoryNotice } from "./LegacyHistoryNotice";
import { Toaster } from "../ui/Toaster";
import { HeaderClockSlot } from "./headerSlot";
import styles from "./AppShell.module.css";

// The mascot's head (sprite rows 1–15, ears to collar) as the logo mark,
// drawn in ink with white eyes and the yellow tag.
const POODLE_HEAD = POODLE_BODY.slice(1, 16).map((row) => row.slice(2, 24));
const LOGO_PALETTE: Record<string, string> = {
  K: "var(--color-ink)",
  D: "var(--color-ink)",
  N: "var(--color-ink)",
  O: "var(--color-ink)",
  W: "var(--color-surface)",
  Y: "var(--color-listening)",
};

interface AppShellProps {
  children: React.ReactNode;
}

interface NavItem {
  label: string;
  /** Absent for a page that isn't built yet: shown, marked "Soon", not a link. */
  to?: string;
  /** One short line shown with the shortcut on a long hover. */
  hint?: string;
  /** Letter for the ⌥ shortcut. */
  key?: string;
  matches?: (pathname: string) => boolean;
}

const navItems: NavItem[] = [
  {
    to: "/dashboard",
    label: "Dashboard",
    hint: "Scores and history",
    key: "D",
    matches: (p) => p === "/dashboard",
  },
  { label: "Lessons" },
  {
    to: "/practice",
    label: "Practice",
    hint: "Every test and drill",
    key: "P",
    matches: (p) =>
      /^\/(practice|toefl|toeic|trial|speak|shadowing|dictation|instant-composition)(\/|$)/.test(
        p,
      ),
  },
  { label: "Analytics" },
  {
    to: "/review",
    label: "Review",
    hint: "Redo what you missed",
    key: "R",
    matches: (p) => p.startsWith("/review"),
  },
  {
    to: "/settings",
    label: "Settings",
    hint: "AI scoring, backup, theme",
    key: "S",
    matches: (p) => p.startsWith("/settings"),
  },
];

const HOME_KEY = "H";

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  /** Remounting after a migration beats making every page watch history. */
  const [historyVersion, setHistoryVersion] = useState(0);
  const [clockSlot, setClockSlot] = useState<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // ⌥ + letter, matched on e.code because ⌥ turns e.key into "®" etc.
      // ⌘ would collide with ⌘R/⌘S; ⌘D stays as the original alias.
      let to: string | undefined;
      if (e.altKey && !e.metaKey && !e.ctrlKey) {
        to =
          e.code === `Key${HOME_KEY}`
            ? "/"
            : navItems.find((i) => i.key && e.code === `Key${i.key}`)?.to;
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d") {
        to = "/dashboard";
      }
      if (!to) return;
      e.preventDefault();
      navigate(to);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigate]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header
        className={[styles.header, scrolled ? styles.headerScrolled : ""].join(
          " ",
        )}
      >
        <div className={styles.headerInner}>
          <Link
            to="/"
            className={styles.logo}
            aria-label="English Test Practice home"
            aria-current={location.pathname === "/" ? "page" : undefined}
            aria-keyshortcuts={`Alt+${HOME_KEY}`}
          >
            <PixelArt
              className={styles.logoMark}
              layers={[POODLE_HEAD]}
              palette={LOGO_PALETTE}
              width={22}
              height={15}
            />
            <span className={styles.logoText}>English Test Practice</span>
          </Link>

          <div className={styles.clockSlot} ref={setClockSlot} />

          <nav className={styles.nav} aria-label="Main navigation">
            {navItems.map((item) => {
              if (!item.to) {
                return (
                  <span
                    key={item.label}
                    className={`${styles.navLink} ${styles.navSoon}`}
                    aria-disabled="true"
                  >
                    {item.label}
                    <span className={styles.soon}>Soon</span>
                  </span>
                );
              }
              const active = item.matches?.(location.pathname) ?? false;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={[
                    styles.navLink,
                    active ? styles.navLinkActive : "",
                  ].join(" ")}
                  aria-current={active ? "page" : undefined}
                  aria-keyshortcuts={`Alt+${item.key}`}
                >
                  {item.label}
                  <span className={styles.kbd} aria-hidden="true">
                    {item.hint}
                    <kbd>⌥{item.key}</kbd>
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className={styles.main} id="main-content" tabIndex={-1}>
        <HeaderClockSlot.Provider value={clockSlot}>
          <Fragment key={historyVersion}>{children}</Fragment>
        </HeaderClockSlot.Provider>
      </main>
      <Toaster />
      <LegacyHistoryNotice onMigrated={() => setHistoryVersion((v) => v + 1)} />
    </div>
  );
}
