import styles from "./Button.module.css";

export type ButtonVariant = "before" | "after";

export function Button({ variant, children }: { variant: ButtonVariant; children: string }) {
  return (
    <button type="button" className={styles[variant]}>
      {children}
    </button>
  );
}
