import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "flex-gap",
  title: "Flex gap widens",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

function Row({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.row}>
        <div className={styles.boxA} />
        <div className={styles.boxB} />
        <div className={styles.boxC} />
      </div>
    </div>
  );
}

export function Before() {
  return <Row styles={beforeStyles} />;
}

export function After() {
  return <Row styles={afterStyles} />;
}
