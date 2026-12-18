import { Button } from "./Button";
import styles from "./Stage.module.css";

export function AfterStory() {
  return (
    <div className={styles.stage} data-testid="stage">
      <Button variant="after">Save</Button>
    </div>
  );
}
