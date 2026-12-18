import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "layered-text-shadow",
  title: "Layered shadows",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <h1 className={styles.heading}>Shadow</h1>
      <div className={styles.card} />
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <h1 className={styles.heading}>Shadow</h1>
      <div className={styles.card} />
    </div>
  );
}
