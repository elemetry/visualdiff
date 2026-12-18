import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "push-siblings",
  title: "Growing block pushes the next",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

function Column({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.column}>
        <div className={styles.block1} />
        <div className={styles.block2} />
      </div>
    </div>
  );
}

export function Before() {
  return <Column styles={beforeStyles} />;
}

export function After() {
  return <Column styles={afterStyles} />;
}
