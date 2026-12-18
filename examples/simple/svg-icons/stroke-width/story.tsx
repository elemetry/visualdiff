import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "stroke-width",
  title: "Stroke thickens",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <svg className={styles.svg} width="640" height="360" shapeRendering="geometricPrecision">
        <line x1="100" y1="100" x2="300" y2="100" stroke="#1d4ed8" strokeWidth="8" fill="none" />
        <rect x="100" y="96" width="200" height="8" fill="#1d4ed8" />
      </svg>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <svg className={styles.svg} width="640" height="360" shapeRendering="geometricPrecision">
        <line x1="100" y1="100" x2="300" y2="100" stroke="#1d4ed8" strokeWidth="28" fill="none" />
        <rect x="100" y="86" width="200" height="28" fill="#1d4ed8" />
      </svg>
    </div>
  );
}
