import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "rotated-label",
  title: "Rotated label",
  hue: "purple" as const,
  width: 640,
  height: 360,
};

export function Before() {
  return (
    <div className={beforeStyles.stage} data-testid="stage">
      <div className={beforeStyles.label}>SHIFT</div>
    </div>
  );
}

export function After() {
  return (
    <div className={afterStyles.stage} data-testid="stage">
      <div className={afterStyles.label}>SHIFT</div>
      <div className={afterStyles.square} />
    </div>
  );
}
