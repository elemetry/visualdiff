import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "row-stripe",
  title: "Zebra stripe appears",
  hue: "red" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.row1}>North</div>
      <div className={styles.row2}>East</div>
      <div className={styles.row3}>South</div>
      <div className={styles.row4}>West</div>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.row1}>North</div>
      <div className={styles.row2}>East</div>
      <div className={styles.row3}>South</div>
      <div className={styles.row4}>West</div>
    </div>
  );
}
