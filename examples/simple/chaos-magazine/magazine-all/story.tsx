import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "magazine-all",
  title: "Magazine spread",
  hue: "purple" as const,
  width: 640,
  height: 360,
};

const copy =
  "he evening edition opened with a quiet claim: color, once treated as decoration, now carries the argument. A single violet shift in the margin can outweigh a paragraph of careful type, and readers notice before they can say why.";

function Spread({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.ruleTop} />
      <p className={styles.column}>
        <span className={styles.drop}>T</span>{copy}
      </p>
      <blockquote className={styles.quote}>
        <div className={styles.wash} />
        <p className={styles.quoteText}>The margin says more than the column.</p>
      </blockquote>
      <div className={styles.figure}>
        <div className={styles.shade} />
      </div>
      <div className={styles.ruleBottom} />
    </div>
  );
}

export function Before() {
  return <Spread styles={beforeStyles} />;
}

export function After() {
  return <Spread styles={afterStyles} />;
}
