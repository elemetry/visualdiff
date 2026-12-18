import { Button } from "./Button";
import styles from "./Stage.module.css";

export function BeforeStory() {
  return (
    <div className={styles.stage} data-testid="stage">
      <Button variant="before">Save</Button>
    </div>
  );
}
