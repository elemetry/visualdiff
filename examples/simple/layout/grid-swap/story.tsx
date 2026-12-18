import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "grid-swap",
  title: "Grid cells swap",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.grid}>
        <div className={styles.cellA}>A</div>
        <div className={styles.cellB}>B</div>
      </div>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.grid}>
        <div className={styles.cellB}>B</div>
        <div className={styles.cellA}>A</div>
      </div>
    </div>
  );
}
