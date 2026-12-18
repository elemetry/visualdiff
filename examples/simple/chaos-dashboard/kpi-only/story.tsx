import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "kpi-only",
  title: "KPI tile moves and recolors",
  hue: "red" as const,
  width: 640,
  height: 360,
};

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <section className={styles.kpi}>
        <div className={styles.value}>128</div>
        <div className={styles.caption}>Orders</div>
      </section>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
