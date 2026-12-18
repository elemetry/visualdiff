import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "kanban",
  title: "Kanban board",
  hue: "purple" as const,
  width: 1280,
  height: 800,
};

type Styles = typeof beforeStyles;

type Card = {
  title: string;
  tag: string;
  tagKind: "tagSlate" | "tagAmber" | "tagSky" | "tagGreen" | "tagIndigo" | "tagRose" | "tagViolet" | "tagLive";
  letter: string;
  face: "face1" | "face2" | "face3" | "face4" | "face5" | "face6" | "face7" | "face8";
  edge?: boolean;
};

type Column = {
  key: "backlog" | "ready" | "progress" | "done";
  name: string;
  count: number;
  cards: Card[];
};

const backlog: Card[] = [
  { title: "Fix tax rounding", tag: "Billing", tagKind: "tagAmber", letter: "M", face: "face1" },
  { title: "Invoice PDF footer", tag: "Billing", tagKind: "tagAmber", letter: "A", face: "face2" },
  { title: "Webhook retry budget", tag: "Platform", tagKind: "tagSky", letter: "R", face: "face3" },
  { title: "Quota warning email", tag: "Mail", tagKind: "tagSlate", letter: "L", face: "face4" },
];

const invite: Card = {
  title: "Invite flow copy",
  tag: "Growth",
  tagKind: "tagGreen",
  letter: "K",
  face: "face5",
};

const shortcuts: Card = {
  title: "Shortcut cheat sheet",
  tag: "Editor",
  tagKind: "tagSlate",
  letter: "J",
  face: "face6",
};

const searchBefore: Card = {
  title: "Empty state for search",
  tag: "Search",
  tagKind: "tagIndigo",
  letter: "S",
  face: "face7",
};

const searchAfter: Card = {
  title: "Empty state for search",
  tag: "Build",
  tagKind: "tagLive",
  letter: "S",
  face: "face7",
  edge: true,
};

const session: Card = {
  title: "Session timeout toast",
  tag: "Auth",
  tagKind: "tagRose",
  letter: "P",
  face: "face8",
};

const archive: Card = {
  title: "Bulk archive progress",
  tag: "Files",
  tagKind: "tagSky",
  letter: "D",
  face: "face2",
};

const doneCards: Card[] = [
  { title: "Rename workspace", tag: "Settings", tagKind: "tagSlate", letter: "C", face: "face3" },
  { title: "Dark mode tokens", tag: "Theme", tagKind: "tagViolet", letter: "N", face: "face1" },
  { title: "CSV column picker", tag: "Export", tagKind: "tagGreen", letter: "T", face: "face4" },
];

const columnsBefore: Column[] = [
  { key: "backlog", name: "Backlog", count: 4, cards: backlog },
  { key: "ready", name: "Ready", count: 3, cards: [searchBefore, invite, shortcuts] },
  { key: "progress", name: "In progress", count: 2, cards: [session, archive] },
  { key: "done", name: "Done", count: 3, cards: doneCards },
];

const columnsAfter: Column[] = [
  { key: "backlog", name: "Backlog", count: 4, cards: backlog },
  { key: "ready", name: "Ready", count: 2, cards: [invite, shortcuts] },
  { key: "progress", name: "In progress", count: 3, cards: [session, archive, searchAfter] },
  { key: "done", name: "Done", count: 3, cards: doneCards },
];

function Board({ styles, columns }: { styles: Styles; columns: Column[] }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.topbar}>
        <div className={styles.logo}>L</div>
        <div className={styles.product}>Lumen</div>
        <div className={styles.board}>Release 2.4</div>
        <div className={styles.filter}>
          <span>Filter</span>
          <span className={styles.filterCaret} />
        </div>
      </header>
      <button type="button" className={styles.newCard}>
        <span className={styles.newCardLabel}>New card</span>
      </button>
      {columns.map((column) => (
        <section key={column.key} className={`${styles.column} ${styles[column.key]}`}>
          <div className={`${styles.accent} ${styles[`accent${column.key}`]}`} />
          <div className={styles.head}>
            <span className={styles.name}>{column.name}</span>
            <span className={styles.count}>{column.count}</span>
          </div>
          {column.cards.map((card) => (
            <article key={card.title} className={card.edge ? `${styles.card} ${styles.cardEdge}` : styles.card}>
              <div className={styles.title}>{card.title}</div>
              <div className={styles.row}>
                <span className={`${styles.tag} ${styles[card.tagKind]}`}>{card.tag}</span>
                <span className={`${styles.avatar} ${styles[card.face]}`}>{card.letter}</span>
              </div>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}

export function Before() {
  return <Board styles={beforeStyles} columns={columnsBefore} />;
}

export function After() {
  return <Board styles={afterStyles} columns={columnsAfter} />;
}
