import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "hairline-rules",
  title: "Hairline rules",
  hue: "purple" as const,
  width: 640,
  height: 360,
};

function Rules({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.ruleTop} />
      <div className={styles.ruleBottom} />
    </div>
  );
}

export function Before() {
  return <Rules styles={beforeStyles} />;
}

export function After() {
  return <Rules styles={afterStyles} />;
}
