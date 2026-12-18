import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "crm",
  title: "Contact record",
  hue: "blue" as const,
  width: 1280,
  height: 800,
};

function Record({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.nav}>
        <div className={styles.brand}>Northwind CRM</div>
        <div className={styles.navLabel}>Workspace</div>
        <div className={styles.navOn}>Contacts</div>
        <div className={styles.navItem}>Companies</div>
        <div className={styles.navItem}>Deals</div>
        <div className={styles.navItem}>Tasks</div>
        <div className={styles.navFoot}>Jordan Lee · Owner</div>
      </aside>

      <div className={styles.avatar}>AS</div>
      <h1 className={styles.name}>Amina Shah</h1>
      <p className={styles.role}>VP Operations, Harbor</p>

      <div className={styles.email}>Email</div>
      <div className={styles.call}>Log call</div>
      <div className={styles.newDeal}>
        <span className={styles.newDealLabel}>New deal</span>
      </div>

      <section className={styles.strip} />
      <div className={styles.kicker}>Open deal</div>
      <div className={styles.dealName}>Harbor expansion</div>
      <div className={styles.dealMeta}>Negotiation · Close Jun 18</div>
      <div className={styles.amount}>$84,000</div>
      <div className={styles.pill}>Open</div>

      <section className={styles.details}>
        <h2 className={styles.cardTitle}>Contact details</h2>
        <div className={styles.fieldLabel}>Email</div>
        <div className={styles.fieldValue}>amina.shah@harbor.example</div>
        <div className={styles.rule1} />
        <div className={styles.fieldLabel2}>Phone</div>
        <div className={styles.fieldValue2}>+1 (415) 555-0148</div>
        <div className={styles.rule2} />
        <div className={styles.fieldLabel3}>Owner</div>
        <div className={styles.fieldValue3}>Jordan Lee</div>
      </section>

      <section className={styles.activity}>
        <h2 className={styles.activityTitle}>Activity</h2>
        <div className={styles.rail} />

        <div className={`${styles.dot} ${styles.dot1}`} />
        <div className={styles.note1}>Called about the pier lease renewal.</div>
        <div className={styles.noteMeta1}>Maya Chen · 2h ago</div>

        <div className={`${styles.dot} ${styles.dot2}`} />
        <div className={styles.note2}>Sent the expansion proposal to Harbor.</div>
        <div className={styles.noteMeta2}>You · Yesterday</div>

        <div className={`${styles.dot} ${styles.dot3}`} />
        <div className={styles.note3}>Walkthrough at the warehouse with ops.</div>
        <div className={styles.noteMeta3}>Jordan Lee · Monday</div>

        <div className={`${styles.dot} ${styles.dot4}`} />
        <div className={styles.note4}>Marked as primary contact for Harbor.</div>
        <div className={styles.noteMeta4}>System · Mar 12</div>
      </section>
    </div>
  );
}

export function Before() {
  return <Record styles={beforeStyles} />;
}

export function After() {
  return <Record styles={afterStyles} />;
}
