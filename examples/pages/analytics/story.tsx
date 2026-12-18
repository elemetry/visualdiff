import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "analytics",
  title: "Analytics overview",
  hue: "blue" as const,
  width: 1280,
  height: 800,
};

const line =
  "0.0,226.6 21.4,207.8 42.8,220.1 64.1,189.1 85.5,137.3 106.9,254.6 128.3,265.4 149.7,202.8 171.0,179.8 192.4,197.8 213.8,156.7 235.2,102.7 256.6,241.7 277.9,252.5 299.3,186.2 320.7,166.1 342.1,142.3 363.4,155.3 384.8,78.2 406.2,232.3 427.6,244.6 449.0,176.2 470.3,131.5 491.7,148.8 513.1,97.0 534.5,44.4 555.9,222.2 577.2,235.9 598.6,162.5 620.0,109.9";

const area = `${line} 620.0,300.0 0.0,300.0`;

const customers = [
  ["Contoso Ltd", "Enterprise", "$24,180"],
  ["Fabrikam Inc.", "Growth", "$18,640"],
  ["Coho Winery", "Enterprise", "$15,920"],
  ["Wide World", "Growth", "$12,410"],
  ["Tailspin Toys", "Starter", "$9,860"],
  ["Lucerne Press", "Growth", "$8,240"],
];

function Icon({ d }: { d: string }) {
  return (
    <svg className="navIcon" viewBox="0 0 16 16" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.sidebar}>
        <div className={styles.sideLabel}>Workspace</div>
        <div className={`${styles.item} ${styles.itemActive}`}>
          <Icon d="M2 2.5h5v5H2zM9 2.5h5v5H9zM2 9.5h5v5H2zM9 9.5h5v5H9z" />
          Overview
        </div>
        <div className={styles.item}>
          <Icon d="M2 12.5l4-4 2.5 2.5L14 4" />
          Revenue
        </div>
        <div className={styles.item}>
          <Icon d="M8 8.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8zM3 13.2c.6-2 2.5-3 5-3s4.4 1 5 3" />
          Customers
        </div>
        <div className={styles.item}>
          <Icon d="M3.2 8a4.8 4.8 0 0 1 8.1-3.4L13 6M12.8 8a4.8 4.8 0 0 1-8.1 3.4L3 10" />
          Retention
        </div>
        <div className={styles.item}>
          <Icon d="M8 10.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM8 2.2v1.6M8 12.2v1.6M2.2 8h1.6M12.2 8h1.6M3.8 3.8l1.1 1.1M11.1 11.1l1.1 1.1M12.2 3.8l-1.1 1.1M4.9 11.1l-1.1 1.1" />
          Settings
        </div>
      </aside>

      <header className={styles.topbar}>
        <div className={styles.product}>Northwind</div>
        <div className={styles.crumb}>Analytics overview</div>
        <div className={styles.pill}>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="2.2" y="3.2" width="11.6" height="10.6" rx="1.4" fill="none" stroke="#64748b" strokeWidth="1.4" />
            <path d="M2.2 6.6h11.6M5.2 1.8v2.4M10.8 1.8v2.4" fill="none" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          Last 30 days
        </div>
      </header>

      <section className={`${styles.tile} ${styles.tileRevenue}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>Revenue</div>
          <div className={styles.figure}>$184,220</div>
          <div className={styles.delta}>
            <span className={styles.up}>+8.2%</span>
            <span className={styles.note}>vs prior</span>
          </div>
        </div>
      </section>
      <section className={`${styles.tile} ${styles.tileOrders}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>Orders</div>
          <div className={styles.figure}>3,842</div>
          <div className={styles.delta}>
            <span className={styles.up}>+3.1%</span>
            <span className={styles.note}>vs prior</span>
          </div>
        </div>
      </section>
      <section className={`${styles.tile} ${styles.tileRefunds}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>Refunds</div>
          <div className={styles.figure}>$6,410</div>
          <div className={styles.delta}>
            <span className={styles.down}>−1.4%</span>
            <span className={styles.note}>vs prior</span>
          </div>
        </div>
      </section>
      <section className={`${styles.tile} ${styles.tileActive}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>Active</div>
          <div className={styles.figure}>1,208</div>
          <div className={styles.delta}>
            <span className={styles.up}>+5.6%</span>
            <span className={styles.note}>accounts</span>
          </div>
        </div>
      </section>

      <section className={styles.chart}>
        <div className={styles.chartTitle}>Gross revenue</div>
        <div className={styles.chartSub}>Daily sales · Nov 18 – Dec 17 · peak $71.5k on Dec 13</div>
        <svg className={styles.plot} viewBox="0 0 668 348" width="668" height="348">
          <text x="40" y="59" textAnchor="end" className={styles.axis}>$70k</text>
          <text x="40" y="131" textAnchor="end" className={styles.axis}>$60k</text>
          <text x="40" y="203" textAnchor="end" className={styles.axis}>$50k</text>
          <text x="40" y="275" textAnchor="end" className={styles.axis}>$40k</text>
          <line x1="48" y1="55.2" x2="668" y2="55.2" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="48" y1="127.2" x2="668" y2="127.2" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="48" y1="199.2" x2="668" y2="199.2" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="48" y1="271.2" x2="668" y2="271.2" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="48" y1="300" x2="668" y2="300" stroke="#cbd5e1" strokeWidth="1" />
          <g transform="translate(48,0)">
            <polygon className={styles.area} points={area} />
            <polyline className={styles.series} points={line} fill="none" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          </g>
        </svg>
        <div className={styles.xAxis}>
          <span>Nov 18</span>
          <span>Nov 25</span>
          <span>Dec 2</span>
          <span>Dec 9</span>
          <span>Dec 16</span>
        </div>
      </section>

      <section className={styles.tableCard}>
        <div className={styles.tableTitle}>Top customers</div>
        <div className={styles.tableSub}>By gross spend, last 30 days</div>
        <div className={styles.cols}>
          <span>Customer</span>
          <span>Plan</span>
          <span>Spend</span>
        </div>
        {customers.map(([name, plan, spend]) => (
          <div className={styles.row} key={name}>
            <span className={styles.customer}>{name}</span>
            <span className={plan === "Enterprise" ? styles.planEnterprise : plan === "Growth" ? styles.planGrowth : styles.planStarter}>
              {plan}
            </span>
            <span className={styles.spend}>{spend}</span>
          </div>
        ))}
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
