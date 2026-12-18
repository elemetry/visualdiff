import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "crosshair",
  title: "One pixel crosshair",
  hue: "blue" as const,
  width: 640,
  height: 360,
};

export function Before() {
  return <div className={beforeStyles.stage} data-testid="stage" />;
}

export function After() {
  return (
    <div className={afterStyles.stage} data-testid="stage">
      <div className={afterStyles.h} />
      <div className={afterStyles.v} />
    </div>
  );
}
