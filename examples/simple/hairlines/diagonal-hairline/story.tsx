import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "diagonal-hairline",
  title: "Diagonal hairline steps",
  hue: "red" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.step1} />
      <div className={styles.step2} />
      <div className={styles.step3} />
      <div className={styles.step4} />
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.step1} />
      <div className={styles.step2} />
      <div className={styles.step3} />
      <div className={styles.step4} />
    </div>
  );
}
