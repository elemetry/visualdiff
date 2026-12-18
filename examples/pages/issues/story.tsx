import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "issues",
  title: "Issue tracker",
  hue: "blue" as const,
  width: 1280,
  height: 800,
};

type Styles = typeof beforeStyles;

const issues = [
  {
    id: "LM-241",
    title: "Saved filters drop page two",
    labels: ["Bug", "Search"],
    assignee: "AK",
    tone: "#0f766e",
    status: "In progress",
    open: false,
  },
  {
    id: "LM-238",
    title: "Avatars overlap on narrow rows",
    labels: ["Polish"],
    assignee: "MR",
    tone: "#6d28d9",
    status: "In review",
    open: true,
  },
  {
    id: "LM-233",
    title: "Shortcut ignores the active filter",
    labels: ["Bug"],
    assignee: "JL",
    tone: "#0369a1",
    status: "Todo",
    open: false,
  },
  {
    id: "LM-229",
    title: "Sidebar restores collapsed groups",
    labels: ["Improvement"],
    assignee: "SP",
    tone: "#b45309",
    status: "Done",
    open: false,
  },
  {
    id: "LM-224",
    title: "Empty inbox keeps the old count",
    labels: ["Bug"],
    assignee: "AK",
    tone: "#0f766e",
    status: "Todo",
    open: false,
  },
  {
    id: "LM-219",
    title: "Status menu closes before save",
    labels: ["Bug"],
    assignee: "NW",
    tone: "#be123c",
    status: "In progress",
    open: false,
  },
  {
    id: "LM-214",
    title: "Amber labels miss contrast",
    labels: ["A11y"],
    assignee: "MR",
    tone: "#6d28d9",
    status: "In review",
    open: false,
  },
  {
    id: "LM-208",
    title: "Bulk move asks for confirmation twice",
    labels: ["Polish"],
    assignee: "JL",
    tone: "#0369a1",
    status: "Done",
    open: false,
  },
  {
    id: "LM-201",
    title: "Paste drops the opening paragraph",
    labels: ["Bug"],
    assignee: "SP",
    tone: "#b45309",
    status: "Todo",
    open: false,
  },
] as const;

const labelClass = {
  Bug: "labelBug",
  Search: "labelSearch",
  Polish: "labelPolish",
  Improvement: "labelImprove",
  A11y: "labelA11y",
} as const;

const statusClass = {
  Todo: "statusTodo",
  "In progress": "statusProgress",
  "In review": "statusReview",
  Done: "statusDone",
} as const;

const nav = [
  { name: "Inbox", count: "12", active: false },
  { name: "My issues", count: "9", active: true },
  { name: "Reviews", count: "4", active: false },
  { name: "Projects", count: "6", active: false },
];

function Stage({ styles }: { styles: Styles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.mark} />
          <span className={styles.brandName}>Lumen</span>
        </div>
        <div className={styles.navLabel}>Workspace</div>
        <nav className={styles.nav}>
          {nav.map((item) => (
            <div
              key={item.name}
              className={item.active ? styles.navItemActive : styles.navItem}
            >
              <span>{item.name}</span>
              <span className={styles.navCount}>{item.count}</span>
            </div>
          ))}
        </nav>
        <div className={styles.account}>
          <span className={styles.accountAvatar}>MR</span>
          <span>
            <span className={styles.accountName}>Maya Reid</span>
            <span className={styles.accountRole}>Engineering</span>
          </span>
        </div>
      </aside>
      <section className={styles.main}>
        <header className={styles.header}>
          <div className={styles.crumb}>
            <span className={styles.crumbMuted}>Projects</span>
            <span className={styles.crumbSep}>/</span>
            <span className={styles.project}>Waypoint</span>
          </div>
        </header>
        <div className={styles.list}>
          {issues.map((issue) => (
            <div key={issue.id} className={issue.open ? styles.rowOpen : styles.row}>
              <span className={styles.issueId}>{issue.id}</span>
              <span className={styles.issueTitle}>{issue.title}</span>
              <span className={styles.labels}>
                {issue.labels.map((label) => (
                  <span key={label} className={`${styles.chip} ${styles[labelClass[label]]}`}>
                    {label}
                  </span>
                ))}
              </span>
              <span className={styles.avatar} style={{ background: issue.tone }}>
                {issue.assignee}
              </span>
              <span
                className={
                  issue.open
                    ? `${styles.chip} ${styles.statusOpen}`
                    : `${styles.chip} ${styles[statusClass[issue.status]]}`
                }
              >
                {issue.status}
              </span>
            </div>
          ))}
        </div>
        <aside className={styles.drawer}>
          <div className={styles.drawerId}>LM-238</div>
          <h1 className={styles.drawerTitle}>Avatars overlap on narrow rows</h1>
          <p className={styles.drawerBody}>
            Assignee initials collide with the status chip whenever a row picks up a second
            label. The circle should keep its own column, and the status should stay fully
            readable at the default list width.
          </p>
          <div className={styles.field}>
            <div className={styles.fieldLabel}>Status</div>
            <div className={styles.fieldValue}>
              <span className={styles.fieldSwatch} />
              In review
            </div>
          </div>
        </aside>
      </section>
      <button type="button" className={styles.filter}>
        Filter
      </button>
      <button type="button" className={styles.newIssue}>
        <span className={styles.newIssueLabel}>New issue</span>
      </button>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
