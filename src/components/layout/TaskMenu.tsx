import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useScoreHistory } from "../../hooks/useScoreHistory";
import { fetchQuestionIndex, firstOpenQuestionPath } from "../../lib/questions";
import styles from "./TaskMenu.module.css";

export interface TaskMenuItem {
  label: string;
  desc: string;
  /** Route path; also the task's directory under public/questions/. */
  path: string;
}

export interface TaskMenuSection {
  key: string;
  label: string;
  items: TaskMenuItem[];
}

interface TaskMenuProps {
  sections: TaskMenuSection[];
}

/** Number of problems registered in each task's index.json, keyed by path. */
function useQuestionCounts(sections: TaskMenuSection[]) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;
    const paths = sections.flatMap((section) =>
      section.items.map((item) => item.path),
    );
    Promise.all(
      paths.map((path) =>
        fetchQuestionIndex(path.replace(/^\//, ""))
          .then((index): [string, number] => [path, index.files.length])
          .catch((): [string, number] => [path, 0]),
      ),
    ).then((entries) => {
      if (!cancelled) setCounts(Object.fromEntries(entries));
    });
    return () => {
      cancelled = true;
    };
  }, [sections]);

  return counts;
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

/**
 * Sections of panels. A task (anything with questions) starts straight into
 * its next open question, with its full list one link away; a hub (a test,
 * a speaking mode) just opens.
 */
export function TaskMenu({ sections }: TaskMenuProps) {
  const navigate = useNavigate();
  const { getAll } = useScoreHistory();
  const counts = useQuestionCounts(sections);

  const open = async (item: TaskMenuItem) => {
    if (!counts[item.path]) return navigate(item.path);
    const taskPath = item.path.replace(/^\//, "");
    const solved = new Set(
      (await getAll())
        .filter((e) => e.taskId === taskPath)
        .map((e) => e.problemId),
    );
    navigate(await firstOpenQuestionPath(taskPath, solved));
  };

  return (
    <div className={styles.sections}>
      {sections.map((section) => (
        <section
          key={section.key}
          className={styles.section}
          aria-labelledby={`menu-${section.key}`}
        >
          <h2 id={`menu-${section.key}`} className={styles.label}>
            {section.label}
          </h2>
          <div className={styles.grid}>
            {section.items.map((item) => {
              const count = counts[item.path];
              return (
                <div key={item.path} className={styles.panel}>
                  <button
                    type="button"
                    className={styles.main}
                    onClick={() => open(item)}
                  >
                    <span className={styles.title}>{item.label}</span>
                    <span className={styles.desc}>{item.desc}</span>
                    <span className={styles.start}>
                      {count ? "Start" : "Open"} {chevron}
                    </span>
                  </button>
                  {!!count && (
                    <Link to={item.path} className={styles.all}>
                      All {count}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
