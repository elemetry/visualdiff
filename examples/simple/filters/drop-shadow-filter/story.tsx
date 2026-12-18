import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "drop-shadow-filter",
  title: "SVG drop shadow",
  hue: "red" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <svg className={styles.graphic} width={640} height={360}>
        <circle cx={160} cy={140} r={50} fill="#38bdf8" />
      </svg>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <svg className={styles.graphic} width={640} height={360}>
        <circle cx={160} cy={140} r={50} fill="#38bdf8" />
      </svg>
    </div>
  );
}
