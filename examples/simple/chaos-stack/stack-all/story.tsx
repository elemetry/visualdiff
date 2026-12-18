import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

const cards = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"] as const;

export const meta = {
  slug: "stack-all",
  title: "Stacked translucent cards",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

function Cards({ styles }: { styles: typeof beforeStyles }) {
  return (
    <>
      {cards.map((name) => (
        <div key={name} className={`${styles.card} ${styles[name]}`} />
      ))}
    </>
  );
}

export function Before() {
  return (
    <div className={beforeStyles.stage} data-testid="stage">
      <Cards styles={beforeStyles} />
    </div>
  );
}

export function After() {
  return (
    <div className={afterStyles.stage} data-testid="stage">
      <Cards styles={afterStyles} />
      <div className={afterStyles.spot} />
      <div className={afterStyles.h} />
      <div className={afterStyles.v} />
    </div>
  );
}
