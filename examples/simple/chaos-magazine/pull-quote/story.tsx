import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "pull-quote",
  title: "Pull quote",
  hue: "purple" as const,
  width: 640,
  height: 360,
};

function Quote({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <blockquote className={styles.quote}>
        <div className={styles.wash} />
        <p className={styles.quoteText}>The margin says more than the column.</p>
      </blockquote>
    </div>
  );
}

export function Before() {
  return <Quote styles={beforeStyles} />;
}

export function After() {
  return <Quote styles={afterStyles} />;
}
