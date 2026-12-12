import { SectionHeader } from "../../components/layout/SectionHeader";
import {
  formatBand,
  type Estimate,
  type Route,
  type SectionKey,
  type TrialResult,
} from "../../lib/trial";
import { BandTrack } from "./BandTrack";
import styles from "./Trial.module.css";

/** The report's header: page title, then one grey panel with the band. */
export function ScoreHeader({
  title,
  date,
  result,
  estimate,
  routes,
}: {
  title: string;
  date: string;
  result: TrialResult;
  estimate: Estimate;
  routes?: Partial<Record<SectionKey, Route>>;
}) {
  const single = result.sections.length === 1 ? result.sections[0] : null;
  const total = single ? single.band : result.overall;
  const route = single && routes?.[single.key];
  const stats = [
    ...(single
      ? [{ label: "Points", value: `${single.points} / ${single.max}` }]
      : []),
    ...(route
      ? [{ label: "Module 2", value: route === "hard" ? "Harder" : "Easier" }]
      : []),
    {
      label: "Estimated real test",
      value: formatBand(
        single ? estimate.sections[single.key] : estimate.overall,
      ),
    },
  ];

  const when = new Date(date).toLocaleString(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  });
  return (
    <>
      <SectionHeader
        title={title}
        subtitle={`${when} · ${single ? single.label : "Full test"}`}
        backTo="/trial"
      />
      <section className={styles.scorePanel} aria-label="Score">
        <div className={styles.scoreTop}>
          <p className={`${styles.bigScore} tnum`}>
            {formatBand(total)}
            <span>/ 6</span>
          </p>
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd className="tnum">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {single ? (
          <BandTrack section={single.key} band={single.band} />
        ) : (
          <ul className={styles.sectionBands}>
            {result.sections.map((s) => (
              <li key={s.key}>
                <span className={styles.statLabel}>{s.label}</span>
                <b className="tnum">{formatBand(s.band)}</b>
                <BandTrack section={s.key} band={s.band} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
