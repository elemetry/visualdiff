import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "nudge-1px",
  title: "Icon nudges one pixel",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

export function Before() {
  const styles = beforeStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <svg className={styles.svg} width="640" height="360" shapeRendering="geometricPrecision">
        <circle cx="150" cy="140" r="36" fill="#1d4ed8" />
        <rect x="400" y="80" width="40" height="80" fill="#1d4ed8" />
      </svg>
    </div>
  );
}

export function After() {
  const styles = afterStyles;
  return (
    <div className={styles.stage} data-testid="stage">
      <svg className={styles.svg} width="640" height="360" shapeRendering="geometricPrecision">
        <circle cx="150" cy="140" r="36" fill="#1d4ed8" transform="translate(1 0)" />
        <rect x="401" y="80" width="40" height="80" fill="#1d4ed8" />
      </svg>
    </div>
  );
}
