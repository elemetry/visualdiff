import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "dashboard-all",
  title: "Dashboard, everything moves",
  hue: "red" as const,
  width: 640,
  height: 360,
};

const sparkBefore = "18,68 46,44 74,58 102,30 130,52 158,36";
const sparkAfter = "22,68 50,44 78,58 106,30 134,52 162,36";

function Stage({ styles, spark }: { styles: typeof beforeStyles; spark: string }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.header}>
        <span>Operations</span>
        <span className={styles.meta}>Week 51</span>
      </header>
      <section className={styles.kpi}>
        <div className={styles.value}>128</div>
        <div className={styles.caption}>Orders</div>
      </section>
      <div className={styles.badge}>Live</div>
      <div className={styles.sparkCard}>
        <svg className={styles.spark} viewBox="0 0 180 96">
          <polyline points={spark} fill="none" stroke="#0f172a" strokeWidth={1} />
        </svg>
      </div>
      <div className={styles.divider} />
      <div className={styles.chartLabel}>Volume</div>
      <div className={styles.bar} />
      <div className={styles.axis} />
      <div className={styles.row}>New route opened</div>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} spark={sparkBefore} />;
}

export function After() {
  return <Stage styles={afterStyles} spark={sparkAfter} />;
}
