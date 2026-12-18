import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "checkout",
  title: "Checkout",
  hue: "blue" as const,
  width: 1280,
  height: 800,
};

function Checkout({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.mark} />
          <div className={styles.brandName}>Atelier</div>
        </div>
        <div className={styles.steps}>
          <div className={styles.step}>Contact</div>
          <div className={styles.stepDivider} />
          <div className={styles.step}>Shipping</div>
          <div className={styles.stepDivider} />
          <div className={styles.stepCurrent}>
            <div className={styles.stepDot} />
            Payment
          </div>
        </div>
      </header>

      <section className={styles.form}>
        <div className={styles.sectionTitle}>Contact</div>
        <div className={styles.fieldGroup}>
          <div className={styles.fieldLabel}>Email</div>
          <div className={styles.field}>maya.chen@example.com</div>
        </div>

        <div className={styles.sectionTitle}>Shipping address</div>
        <div className={styles.fieldGroup}>
          <div className={styles.fieldLabel}>Full name</div>
          <div className={styles.field}>Maya Chen</div>
        </div>
        <div className={styles.fieldGroup}>
          <div className={styles.fieldLabel}>Address</div>
          <div className={styles.field}>418 Grove Street, Apt 4</div>
        </div>
        <div className={styles.split}>
          <div className={`${styles.fieldGroup} ${styles.city}`}>
            <div className={styles.fieldLabel}>City</div>
            <div className={styles.field}>Portland</div>
          </div>
          <div className={`${styles.fieldGroup} ${styles.region}`}>
            <div className={styles.fieldLabel}>State</div>
            <div className={styles.field}>OR</div>
          </div>
          <div className={`${styles.fieldGroup} ${styles.postal}`}>
            <div className={styles.fieldLabel}>Postal code</div>
            <div className={styles.field}>97214</div>
          </div>
        </div>

        <div className={styles.sectionTitle}>Shipping method</div>
        <div className={styles.method}>
          <div className={styles.radio} />
          <div className={styles.methodCopy}>
            <div className={styles.methodName}>Standard</div>
            <div className={styles.methodMeta}>5–7 business days</div>
          </div>
          <div className={styles.methodPrice}>$8</div>
        </div>
        <div className={styles.express}>
          <div className={styles.radio} />
          <div className={styles.methodCopy}>
            <div className={styles.methodName}>Express</div>
            <div className={styles.methodMeta}>2 business days</div>
          </div>
          <div className={styles.methodPrice}>$18</div>
        </div>
      </section>

      <section className={styles.summary}>
        <div className={styles.sectionTitle}>Order summary</div>
        <div className={styles.item}>
          <div className={styles.swatchSand} />
          <div className={styles.itemCopy}>
            <div className={styles.itemName}>Linen overshirt</div>
            <div className={styles.itemMeta}>Sand · Size M</div>
          </div>
          <div className={styles.itemPrice}>$128</div>
        </div>
        <div className={styles.item}>
          <div className={styles.swatchInk} />
          <div className={styles.itemCopy}>
            <div className={styles.itemName}>Wool scarf</div>
            <div className={styles.itemMeta}>Charcoal · One size</div>
          </div>
          <div className={styles.itemPrice}>$64</div>
        </div>
        <div className={styles.delivery}>
          <div className={styles.deliveryTitle}>Ships from Portland</div>
          <div className={styles.deliveryBody}>Standard service, 5–7 business days.</div>
        </div>
        <div className={styles.totals}>
          <div className={styles.line}>
            <span className={styles.lineLabel}>Subtotal</span>
            <span className={styles.lineValue}>$192</span>
          </div>
          <div className={styles.line}>
            <span className={styles.lineLabel}>Shipping</span>
            <span className={styles.lineValue}>$8</span>
          </div>
          <div className={styles.totalLine}>
            <span>Total</span>
            <span className={styles.totalAmount}>$200</span>
          </div>
        </div>
        <div className={styles.pay}>Pay $200</div>
      </section>
    </div>
  );
}

export function Before() {
  return <Checkout styles={beforeStyles} />;
}

export function After() {
  return <Checkout styles={afterStyles} />;
}
