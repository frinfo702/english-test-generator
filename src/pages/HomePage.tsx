import { useEffect, useId, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { StreakCalendar } from "../components/ui/StreakCalendar";
import {
  useScoreHistory,
  type ScoreEntry,
  type TaskId,
} from "../hooks/useScoreHistory";
import { getAllAttempts, type Attempt } from "../lib/attempts";
import { pickFocusTask } from "../lib/focusTask";
import { firstOpenQuestionPath } from "../lib/questions";
import { RECALL_PATH, buildReviewItems, dueItems } from "../lib/review";
import { loadScoreGoal } from "../lib/scoreGoal";
import {
  TRIAL_SECTIONS,
  estimateScore,
  formatBand,
  type SectionKey,
} from "../lib/trial";
import { TASK_NAMES } from "./trial/taskNames";
import styles from "./HomePage.module.css";

interface Destination {
  label: string;
  hint: string;
  path: string;
  keys?: string;
}

const HUBS: Destination[] = [
  {
    label: "TOEFL iBT 2026",
    hint: "All four sections",
    path: "/toefl",
    keys: "reading writing listening speaking",
  },
  { label: "TOEIC L&R", hint: "Parts 2–7", path: "/toeic" },
  {
    label: "Practice Test",
    hint: "Timed TOEFL, scored 1–6",
    path: "/trial",
    keys: "mock exam trial full",
  },
  {
    label: "Speaking Loop",
    hint: "Talk, see natural English, redo",
    path: "/speak",
    keys: "speaking fluency",
  },
  {
    label: "Conversation",
    hint: "An AI partner that asks back",
    path: "/speak/talk",
    keys: "speaking talk chat ai",
  },
  {
    label: "Chunk Cards",
    hint: "Spaced recall, out loud",
    path: "/speak/cards",
    keys: "speaking vocabulary phrases",
  },
  {
    label: "Review",
    hint: "Redo what you got wrong",
    path: "/review",
    keys: "mistakes wrong",
  },
  {
    label: "Dashboard",
    hint: "Scores and history",
    path: "/dashboard",
    keys: "progress",
  },
];

const TASKS: Destination[] = Object.entries(TASK_NAMES).map(([id, label]) => {
  const [test, section] = id.split("/");
  const hint =
    test === "toefl"
      ? `TOEFL · ${section[0].toUpperCase()}${section.slice(1)}`
      : test === "toeic"
        ? `TOEIC · ${Number(id.slice(-1)) <= 4 ? "Listening" : "Reading"}`
        : "Daily drill";
  return { label: label!, hint, path: `/${id}` };
});

const ALL = [...HUBS, ...TASKS];

function search(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return ALL.filter((d) => {
    const hay = `${d.label} ${d.hint} ${d.keys ?? ""} ${d.path}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  }).slice(0, 6);
}

const SECTION_COLOR: Record<SectionKey, string> = {
  reading: "var(--color-reading)",
  listening: "var(--color-listening)",
  writing: "var(--color-writing)",
  speaking: "var(--color-speaking)",
};

/** Band on the 1–6 scale as a 0–100% position along a track. */
const pos = (band: number) => `${((band - 1) / 5) * 100}%`;

const taskName = (id: TaskId) => TASK_NAMES[id] ?? id;

/**
 * The task a section's Start opens: the one recent scores say needs work,
 * else the one practised least, so untouched tasks come up first.
 */
function sectionTask(section: SectionKey, entries: ScoreEntry[]): TaskId {
  const ids = [
    ...new Set(
      TRIAL_SECTIONS.find((s) => s.key === section)!.tasks.map((t) => t.taskId),
    ),
  ];
  const byTask: Partial<Record<TaskId, ScoreEntry[]>> = {};
  for (const e of entries)
    if (ids.includes(e.taskId)) (byTask[e.taskId] ??= []).push(e);
  const runs = (id: TaskId) => byTask[id]?.length ?? 0;
  return (
    pickFocusTask(byTask) ?? ids.reduce((a, b) => (runs(b) < runs(a) ? b : a))
  );
}

/** Straight into a question: the first one not yet answered, else the first. */
const questionPath = (taskId: TaskId, entries: ScoreEntry[]) =>
  firstOpenQuestionPath(
    taskId,
    new Set(entries.filter((e) => e.taskId === taskId).map((e) => e.problemId)),
  );

function ago(iso: string, now = new Date()) {
  const day = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((day(now) - day(new Date(iso))) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;
}

const chevron = (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M4.5 2.5 8 6l-3.5 3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const searchIcon = (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <circle
      cx="8"
      cy="8"
      r="5.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="m12.2 12.2 3.3 3.3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

function SearchBox() {
  const navigate = useNavigate();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(query), [query]);
  const open = results.length > 0;

  // "/" jumps to the box from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        el &&
        (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)
      )
        return;
      e.preventDefault();
      document.getElementById(`${listId}-input`)?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [listId]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!open) return;
      e.preventDefault();
      const dir = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + dir + results.length) % results.length);
    } else if (e.key === "Enter" && open) {
      navigate(results[active].path);
    } else if (e.key === "Escape") {
      setQuery("");
    }
  };

  return (
    <div className={styles.search}>
      {searchIcon}
      <input
        id={`${listId}-input`}
        className={styles.input}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setQuery("")}
        placeholder="Try “reading”, “part 5” or “speaking”"
        aria-label="Find a test, section or drill"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        autoComplete="off"
        spellCheck={false}
      />
      {open && (
        <ul id={listId} role="listbox" className={styles.results}>
          {results.map((d, i) => (
            <li
              key={d.path}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={styles.result}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => {
                // Keep focus in the input until the route changes.
                e.preventDefault();
                navigate(d.path);
              }}
            >
              <span>{d.label}</span>
              <span className={styles.resultHint}>{d.hint}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const { getAll } = useScoreHistory();
  const [entries, setEntries] = useState<ScoreEntry[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [goal] = useState(loadScoreGoal);

  useEffect(() => {
    let live = true;
    getAll().then((e) => live && setEntries(e));
    getAllAttempts().then((a) => live && setAttempts(a));
    return () => {
      live = false;
    };
  }, [getAll]);

  const estimate = useMemo(() => estimateScore(attempts), [attempts]);
  const due = useMemo(
    () => dueItems(buildReviewItems(attempts), new Date()),
    [attempts],
  );
  const dates = useMemo(() => entries.map((e) => e.date), [entries]);
  const last = entries.reduce<ScoreEntry | null>(
    (a, e) => (!a || e.date > a.date ? e : a),
    null,
  );

  const start = (taskId: TaskId) => {
    questionPath(taskId, entries).then((path) => navigate(path));
  };

  return (
    <div className={styles.page}>
      <h1 className="sr-only">Home</h1>
      <SearchBox />

      <section className={styles.skills} aria-label="Sections">
        {TRIAL_SECTIONS.map((s) => {
          const band = estimate.sections[s.key];
          const target = goal.sections[s.key];
          return (
            <button
              key={s.key}
              type="button"
              className={`${styles.panel} ${styles.skill}`}
              onClick={() => start(sectionTask(s.key, entries))}
            >
              <span className={styles.label}>{s.label}</span>
              <span className={styles.band}>
                <b className="tnum">{formatBand(band)}</b>
                {target !== null && <span>/ goal {formatBand(target)}</span>}
              </span>
              <span
                className={styles.track}
                style={{ ["--c" as string]: SECTION_COLOR[s.key] }}
                aria-hidden="true"
              >
                {band !== null && <i style={{ width: pos(band) }} />}
                {target !== null && (
                  <span className={styles.tick} style={{ left: pos(target) }} />
                )}
              </span>
              <span className={styles.more}>Start {chevron}</span>
            </button>
          );
        })}
      </section>

      <StreakCalendar dates={dates} minimal />

      <section className={styles.row}>
        {last ? (
          <button
            type="button"
            className={styles.panel}
            onClick={() => start(last.taskId)}
          >
            <span className={styles.label}>
              Last practised · {ago(last.date)}
            </span>
            <span className={styles.title}>{taskName(last.taskId)}</span>
            <span className={styles.more}>Next question {chevron}</span>
          </button>
        ) : (
          <Link to="/practice" className={styles.panel}>
            <span className={styles.label}>Nothing practised yet</span>
            <span className={styles.title}>Pick a test or a drill</span>
            <span className={styles.more}>Practice {chevron}</span>
          </Link>
        )}

        <div className={styles.panel}>
          <span className={styles.label}>Due for review</span>
          <span className={styles.count}>
            <b className="tnum">{due.length}</b>
            <span>question{due.length === 1 ? "" : "s"}</span>
          </span>
          {due.length > 0 ? (
            <ul className={styles.due}>
              {due.slice(0, 3).map((item) => (
                <li key={item.key}>
                  <Link to={`${RECALL_PATH}${item.taskId}/${item.problemId}`}>
                    {taskName(item.taskId)} · {item.problemId}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <span className={styles.sub}>
              Missed questions come back here when they're due.
            </span>
          )}
          <Link to="/review" className={styles.more}>
            Review {chevron}
          </Link>
        </div>
      </section>
    </div>
  );
}
