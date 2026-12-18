import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "rotate-3deg",
  title: "Rotation",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.bar} />
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
