import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "checker-shift",
  title: "Checkerboard shifts one cell",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

const COLS = 16;
const ROWS = 10;

function Stage({ styles }: { styles: typeof beforeStyles }) {
  const cells = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if ((col + row) % 2 !== 0) continue;
      cells.push(
        <div
          key={`${col}-${row}`}
          className={styles.cell}
          style={{ left: col * 20, top: row * 20 }}
        />,
      );
    }
  }

  return (
    <div className={styles.stage} data-testid="stage">
      <div className={styles.block}>
        <div className={styles.grid}>{cells}</div>
      </div>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
