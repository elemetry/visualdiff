import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "weight-and-tracking",
  title: "Weight and tracking",
  hue: "purple" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.word}>Tracking</div>
      <div className={styles.swatch} />
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.word}>Tracking</div>
      <div className={styles.swatch} />
    </div>
  );
}
