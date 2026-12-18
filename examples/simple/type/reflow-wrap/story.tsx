import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "reflow-wrap",
  title: "Column reflow",
  hue: "purple" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.column}>
        The quick brown fox jumps over the lazy dog and then wraps onto another line.
      </div>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.column}>
        The quick brown fox jumps over the lazy dog and then wraps onto another line.
      </div>
    </div>
  );
}
