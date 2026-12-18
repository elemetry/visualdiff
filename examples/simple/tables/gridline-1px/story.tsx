import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "gridline-1px",
  title: "One pixel grid lines appear",
  hue: "red" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={`${styles.cell} ${styles.r1} ${styles.c1}`}>A1</div>
      <div className={`${styles.cell} ${styles.r1} ${styles.c2}`}>B1</div>
      <div className={`${styles.cell} ${styles.r1} ${styles.c3}`}>C1</div>
      <div className={`${styles.cell} ${styles.r2} ${styles.c1}`}>A2</div>
      <div className={`${styles.cell} ${styles.r2} ${styles.c2}`}>B2</div>
      <div className={`${styles.cell} ${styles.r2} ${styles.c3}`}>C2</div>
      <div className={`${styles.cell} ${styles.r3} ${styles.c1}`}>A3</div>
      <div className={`${styles.cell} ${styles.r3} ${styles.c2}`}>B3</div>
      <div className={`${styles.cell} ${styles.r3} ${styles.c3}`}>C3</div>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={`${styles.cell} ${styles.r1} ${styles.c1}`}>A1</div>
      <div className={`${styles.cell} ${styles.r1} ${styles.c2}`}>B1</div>
      <div className={`${styles.cell} ${styles.r1} ${styles.c3}`}>C1</div>
      <div className={`${styles.cell} ${styles.r2} ${styles.c1}`}>A2</div>
      <div className={`${styles.cell} ${styles.r2} ${styles.c2}`}>B2</div>
      <div className={`${styles.cell} ${styles.r2} ${styles.c3}`}>C2</div>
      <div className={`${styles.cell} ${styles.r3} ${styles.c1}`}>A3</div>
      <div className={`${styles.cell} ${styles.r3} ${styles.c2}`}>B3</div>
      <div className={`${styles.cell} ${styles.r3} ${styles.c3}`}>C3</div>
      <div className={styles.hRule} />
      <div className={styles.vRule1} />
      <div className={styles.vRule2} />
    </div>
  );
}
