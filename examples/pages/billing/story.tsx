import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "billing",
  title: "Billing settings",
  hue: "red" as const,
  width: 1280,
  height: 800,
};

const invoices = [
  ["Dec 1, 2026", "INV-1842", "$49.00"],
  ["Nov 1, 2026", "INV-1796", "$49.00"],
  ["Oct 1, 2026", "INV-1734", "$49.00"],
  ["Sep 1, 2026", "INV-1688", "$49.00"],
] as const;

const features = [
  "Unlimited projects",
  "30-day audit log",
  "Priority email support",
  "SAML single sign-on",
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.nav}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M8 1.5 14.5 8 8 14.5 1.5 8 8 1.5Z" fill="#fff" />
            </svg>
          </span>
          <span className={styles.word}>Nimbus</span>
        </div>
        <div className={styles.sectionLabel}>Workspace</div>
        <div className={styles.item}>
          <span className={styles.icon}>
            <Icon d="M8 6.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" />
          </span>
          Settings
        </div>
        <div className={styles.itemActive} aria-current="page">
          <span className={styles.icon}>
            <Icon d="M2 4.5h12v8H2v-8ZM2 7h12" />
          </span>
          Billing
        </div>
        <div className={styles.item}>
          <span className={styles.icon}>
            <Icon d="M6 6.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM2.6 13.2c.3-2 1.6-3 3.4-3s3.1 1 3.4 3M11.2 6.1a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8ZM10.2 10.2c1.2-.2 2.3.2 3.1 1.4" />
          </span>
          Team
        </div>
        <div className={styles.item}>
          <span className={styles.icon}>
            <Icon d="M6.2 8.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 6.2h6.2M12.2 6.2V8M14 6.2v1.2" />
          </span>
          API keys
        </div>
        <div className={styles.user}>
          <span className={styles.avatar}>RQ</span>
          <span className={styles.userText}>
            <span className={styles.userName}>Riley Quinn</span>
            <span className={styles.userEmail}>riley@nimbus.app</span>
          </span>
        </div>
      </aside>

      <header className={styles.topbar}>
        <h1 className={styles.title}>Billing</h1>
        <label className={styles.search}>
          <span className={styles.searchIcon}>
            <Icon d="M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM10.6 10.6 14 14" />
          </span>
          <input className={styles.searchInput} placeholder="Search billing" readOnly />
        </label>
      </header>

      <section className={styles.planSlot}>
        <div className={styles.planFrame} />
        <div className={styles.planBody}>
          <div className={styles.planTop}>
            <div>
              <div className={styles.kicker}>Current plan</div>
              <h2 className={styles.planName}>Pro</h2>
            </div>
            <p className={styles.price}>
              <span className={styles.priceAmount}>$49</span>
              <span className={styles.period}>/mo</span>
            </p>
          </div>
          <p className={styles.blurb}>Billed monthly. Renews January 1, 2027.</p>
          <ul className={styles.features}>
            {features.map((feature) => (
              <li key={feature} className={styles.feature}>
                <span className={styles.check}>
                  <Icon d="M3 8.2 6.2 11.4 13 4.6" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.payment}>
        <h2 className={styles.cardTitle}>Payment method</h2>
        <div className={styles.method}>
          <span className={styles.visa}>VISA</span>
          <span>
            <span className={styles.methodPrimary}>Visa **** 4242</span>
            <span className={styles.methodMeta}>Expires 08/28 · Default for invoices</span>
          </span>
        </div>
      </section>

      <button className={styles.update} type="button">
        <span className={styles.updateLabel}>Update payment</span>
      </button>

      <section className={styles.invoices}>
        <div className={styles.invoiceHead}>
          <h2 className={styles.cardTitle}>Invoices</h2>
          <span className={styles.invoiceNote}>Four most recent charges</span>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Number</th>
              <th>Status</th>
              <th className={styles.amountCol}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(([date, number, amount]) => (
              <tr key={number}>
                <td>{date}</td>
                <td>{number}</td>
                <td>
                  <span className={styles.paid}>Paid</span>
                </td>
                <td className={styles.amountCol}>{amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
