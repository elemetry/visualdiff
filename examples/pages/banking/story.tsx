import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "banking",
  title: "Checking account",
  hue: "purple" as const,
  width: 1280,
  height: 800,
};

const transactions = [
  { date: "Dec 16", merchant: "Northwind Labs", category: "Payroll", amount: "+$4,820.00", credit: true },
  { date: "Dec 15", merchant: "Harbor Property", category: "Rent", amount: "−$2,450.00", credit: false },
  { date: "Dec 14", merchant: "Whole Foods Market", category: "Groceries", amount: "−$86.42", credit: false },
  { date: "Dec 12", merchant: "Shell", category: "Transport", amount: "−$54.18", credit: false },
  { date: "Dec 11", merchant: "Netflix", category: "Entertainment", amount: "−$15.49", credit: false },
  { date: "Dec 09", merchant: "Blue Bottle Coffee", category: "Dining", amount: "−$6.75", credit: false },
  { date: "Dec 08", merchant: "Pacific Gas & Electric", category: "Utilities", amount: "−$142.30", credit: false },
  { date: "Dec 07", merchant: "Trader Joe's", category: "Groceries", amount: "−$63.11", credit: false },
];

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.sidebar}>
        <div className={styles.brand}>Harbor</div>
        <div className={styles.brandMeta}>Personal banking</div>
        <nav className={styles.nav}>
          <a className={styles.navItem} href="#home">Home</a>
          <a className={`${styles.navItem} ${styles.navActive}`} href="#accounts">Accounts</a>
          <a className={styles.navItem} href="#transfers">Transfers</a>
          <a className={styles.navItem} href="#cards">Cards</a>
        </nav>
      </aside>

      <section className={styles.balance}>
        <p className={styles.accountLabel}>Checking</p>
        <p className={styles.accountNumber}>**** 2194</p>
        <p className={styles.balanceValue}>$18,420.55</p>
        <p className={styles.balanceCaption}>Available balance</p>
        <button type="button" className={styles.transfer}>Transfer</button>
      </section>

      <section className={styles.activity}>
        <h2 className={styles.sectionTitle}>Recent transactions</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Merchant</th>
              <th>Category</th>
              <th className={styles.amountCol}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((row) => (
              <tr key={`${row.date}-${row.merchant}`}>
                <td>{row.date}</td>
                <td>{row.merchant}</td>
                <td>{row.category}</td>
                <td className={row.credit ? styles.credit : styles.amountCol}>{row.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <aside className={styles.spend}>
        <h2 className={styles.sectionTitle}>Spending</h2>
        <p className={styles.spendMeta}>December</p>
        <div className={styles.metric}>
          <div className={styles.metricLabel}>
            <span>Housing</span>
            <span>$2,450</span>
          </div>
          <div className={styles.track}>
            <div className={styles.barHousing} />
          </div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricLabel}>
            <span>Groceries</span>
            <span>$486</span>
          </div>
          <div className={styles.track}>
            <div className={styles.barGroceries} />
          </div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricLabel}>
            <span>Transport</span>
            <span>$182</span>
          </div>
          <div className={styles.track}>
            <div className={styles.barTransport} />
          </div>
        </div>
      </aside>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
