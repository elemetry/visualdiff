import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "inbox",
  title: "Inbox",
  hue: "purple" as const,
  width: 1280,
  height: 800,
};

const folders = [
  { name: "Inbox", count: "24" },
  { name: "Starred", count: "3" },
  { name: "Sent", count: "18" },
  { name: "Drafts", count: "2" },
  { name: "Archive", count: "140" },
];

const messages = [
  {
    sender: "Maya Chen",
    subject: "Q3 launch review moved to Thursday",
    preview: "Design review is now 2:00pm. Deck tonight.",
    time: "9:14 AM",
  },
  {
    sender: "Jordan Hale",
    subject: "Re: contract redlines",
    preview: "Legal signed off on sections 4 and 7.",
    time: "8:02 AM",
  },
  {
    sender: "Priya Nair",
    subject: "Ship notes for Friday",
    preview: "We can cut the beta flag if migration finishes.",
    time: "Yesterday",
  },
  {
    sender: "Owen Brooks",
    subject: "Lunch near the office?",
    preview: "New place on 5th. Sandwiches at 12:30?",
    time: "Yesterday",
  },
  {
    sender: "Helena Vogt",
    subject: "Invoice 1842",
    preview: "March invoice attached. Net 15, same account.",
    time: "Mon",
  },
  {
    sender: "Chris Adelman",
    subject: "Interview loop, Alex Rivera",
    preview: "Two more panels Thursday. Holding the calendar.",
    time: "Mon",
  },
  {
    sender: "Sam Okonkwo",
    subject: "Workspace photos",
    preview: "Lobby shots are up. North wall needs a wider frame.",
    time: "Sun",
  },
  {
    sender: "Riley Park",
    subject: "Offsite agenda draft",
    preview: "Morning is product, then the lake walk.",
    time: "Sat",
  },
];

function Inbox({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.topbar}>
        <span className={styles.mark} />
        <span className={styles.mailbox}>Northwind</span>
        <div className={styles.search}>
          <svg className={styles.searchIcon} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="4.25" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <path d="M10.4 10.4 L13.5 13.5" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className={styles.searchText}>Search mail</span>
        </div>
      </header>
      <nav className={styles.sidebar}>
        {folders.map((folder) => (
          <div
            key={folder.name}
            className={folder.name === "Inbox" ? `${styles.folder} ${styles.folderOn}` : styles.folder}
          >
            <span className={styles.folderName}>{folder.name}</span>
            <span className={styles.folderCount}>{folder.count}</span>
          </div>
        ))}
      </nav>
      <div className={styles.list}>
        {messages.map((message, index) => (
          <article key={message.sender} className={index === 1 ? `${styles.row} ${styles.rowOn}` : styles.row}>
            {index === 1 ? <span className={styles.dot} /> : null}
            <div className={styles.sender}>{message.sender}</div>
            <div className={styles.time}>{message.time}</div>
            <div className={styles.listSubject}>{message.subject}</div>
            <div className={styles.preview}>{message.preview}</div>
          </article>
        ))}
      </div>
      <section className={styles.pane}>
        <div className={styles.paneBody}>
          <h1 className={styles.subject}>Re: contract redlines</h1>
          <div className={styles.avatar}>JH</div>
          <div className={styles.fromName}>Jordan Hale</div>
          <div className={styles.fromMeta}>to me · jordan.hale@northwind.example</div>
          <div className={styles.sentAt}>8:02 AM</div>
          <p className={styles.body}>Legal signed off on sections 4 and 7 of the master agreement.</p>
          <p className={styles.body}>The remaining open point is the indemnity cap in section 9.</p>
          <p className={styles.body}>
            If we hold the cap at twelve months of fees, they will send a clean copy this afternoon. I can
            countersign before the Friday board note.
          </p>
          <button type="button" className={styles.reply}>
            Reply
          </button>
        </div>
      </section>
    </div>
  );
}

export function Before() {
  return <Inbox styles={beforeStyles} />;
}

export function After() {
  return <Inbox styles={afterStyles} />;
}
