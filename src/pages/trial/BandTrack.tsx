import { BAND_STEPS } from "../../lib/scoreGoal";
import type { SectionKey } from "../../lib/trial";
import styles from "./Trial.module.css";

/** Each section's mark colour, as a custom property name. */
export const SECTION_HUES = {
  reading: "--color-reading",
  listening: "--color-listening",
  writing: "--color-writing",
  speaking: "--color-speaking",
} as const;

const MIN = BAND_STEPS[0];
const MAX = BAND_STEPS[BAND_STEPS.length - 1];
const pos = (band: number) => `${((band - MIN) / (MAX - MIN)) * 100}%`;

/** A 4px 1–6 track in the section's colour, with an ink tick at the goal. */
export function BandTrack({
  section,
  band,
  goal = null,
}: {
  section: SectionKey;
  band: number | null;
  goal?: number | null;
}) {
  return (
    <span
      className={styles.track}
      style={{ ["--c" as string]: `var(${SECTION_HUES[section]})` }}
      // The band is always printed beside it.
      aria-hidden="true"
    >
      {band !== null && <i style={{ width: pos(band) }} />}
      {goal !== null && (
        <span className={styles.tick} style={{ left: pos(goal) }} />
      )}
    </span>
  );
}
