import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "sparkline-only",
  title: "Sparkline shifts",
  hue: "red" as const,
  width: 640,
  height: 360,
};

const pointsBefore = "20,100 60,80 100,90 140,40 180,70";
const pointsAfter = "28,100 68,80 108,90 148,40 188,70";

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.card}>
        <svg className={styles.spark} viewBox="0 0 400 160">
          <polyline points={pointsBefore} fill="none" stroke="#0f172a" strokeWidth={1} />
        </svg>
      </div>
      <div className={styles.rule} />
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.mark} />
      <div className={styles.card}>
        <svg className={styles.spark} viewBox="0 0 400 160">
          <polyline points={pointsAfter} fill="none" stroke="#0f172a" strokeWidth={1} />
        </svg>
      </div>
      <div className={styles.rule} />
    </div>
  );
}
