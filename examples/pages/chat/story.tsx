import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "chat",
  title: "Team chat",
  hue: "purple" as const,
  width: 1280,
  height: 800,
};

type Styles = typeof beforeStyles;

const people = [
  { name: "Maya Chen", preview: "Can you review the deck before noon?", time: "9:41 AM", unread: "3", initials: "MC", tone: "teal", active: true },
  { name: "Jordan Hale", preview: "Pushed the notes to the doc", time: "9:18 AM", unread: "", initials: "JH", tone: "amber", active: false },
  { name: "Priya Shah", preview: "Standup moved to 10:30", time: "Yesterday", unread: "", initials: "PS", tone: "rose", active: false },
  { name: "Luis Ortega", preview: "The preview looks right to me", time: "Yesterday", unread: "", initials: "LO", tone: "sky", active: false },
  { name: "Sam Okonkwo", preview: "I’ll take the Friday deploy", time: "Mon", unread: "", initials: "SO", tone: "lime", active: false },
  { name: "Elena Voss", preview: "Thanks, that unblocked the build", time: "Mon", unread: "", initials: "EV", tone: "slate", active: false },
];

type Line = { side: "in" | "out"; text: string; wide?: boolean };

const lines: Line[] = [
  { side: "in", text: "Morning — can you review the deck before noon?" },
  { side: "out", text: "Looking now." },
  { side: "in", text: "The pricing slide still has last quarter’s numbers." },
  { side: "out", text: "Shipped the preview.", wide: true },
  { side: "in", text: "Perfect. I’ll send it to the client after lunch." },
  { side: "out", text: "I’ll stay on the thread if they have questions." },
  { side: "in", text: "Jordan also asked about the launch checklist." },
  { side: "out", text: "It’s in the shared doc, section three." },
  { side: "in", text: "Found it. I’ll tick off the remaining items." },
  { side: "out", text: "Ping me if anything is blocked." },
  { side: "in", text: "Will do. Thanks for turning this around." },
  { side: "out", text: "Anytime." },
];

function Paperclip() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ComposeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20h9" fill="none" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M16.5 3.5a2.12 2.12 0 013 3L8 18l-4 1 1-4 11.5-11.5z"
        fill="none"
        stroke="#334155"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stage({ styles }: { styles: Styles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.rail}>
        <div className={styles.railHead}>
          <div className={styles.railTitle}>Messages</div>
          <button type="button" className={styles.compose} aria-label="New message">
            <ComposeIcon />
          </button>
        </div>
        <ul className={styles.list}>
          {people.map((person) => (
            <li key={person.name} className={person.active ? `${styles.item} ${styles.itemOn}` : styles.item}>
              <div className={`${styles.avatar} ${styles[person.tone as Tone]}`}>{person.initials}</div>
              <div className={styles.who}>{person.name}</div>
              <div className={styles.when}>{person.time}</div>
              <div className={styles.preview}>{person.preview}</div>
              {person.unread ? <div className={styles.badge}>{person.unread}</div> : <span />}
            </li>
          ))}
        </ul>
      </aside>
      <section className={styles.main}>
        <header className={styles.header}>
          <div className={`${styles.avatar} ${styles.teal}`}>MC</div>
          <div className={styles.identity}>
            <div className={styles.name}>Maya Chen</div>
            <div className={styles.presence}>
              <span className={styles.dot} />
              Active now
            </div>
          </div>
        </header>
        <div className={styles.thread}>
          {lines.map((line, index) =>
            line.wide ? (
              <div key={index} className={`${styles.bubble} ${styles.out} ${styles.wide}`} data-bubble="wide">
                <span className={styles.wideLead}>Shipped the preview.</span>
                <span className={styles.wideTail}>Checks are green.</span>
                <span className={styles.wideTime}>9:36 AM</span>
              </div>
            ) : (
              <div key={index} className={`${styles.bubble} ${line.side === "out" ? styles.out : styles.in}`}>
                {line.text}
              </div>
            ),
          )}
        </div>
        <div className={styles.composer}>
          <button type="button" className={styles.attach} aria-label="Attach">
            <Paperclip />
          </button>
          <input className={styles.field} placeholder="Message Maya" aria-label="Message" readOnly />
          <button type="button" className={styles.send}>
            Send
          </button>
        </div>
      </section>
    </div>
  );
}

type Tone = "teal" | "amber" | "rose" | "sky" | "lime" | "slate";

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
