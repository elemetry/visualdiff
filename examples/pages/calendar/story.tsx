import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "calendar",
  title: "Week calendar",
  hue: "red" as const,
  width: 1280,
  height: 800,
};

const hours = [
  { label: "8 AM", y: 112 },
  { label: "9 AM", y: 180 },
  { label: "10 AM", y: 248 },
  { label: "11 AM", y: 316 },
  { label: "12 PM", y: 384 },
  { label: "1 PM", y: 452 },
  { label: "2 PM", y: 520 },
  { label: "3 PM", y: 588 },
  { label: "4 PM", y: 656 },
  { label: "5 PM", y: 724 },
  { label: "6 PM", y: 792 },
];

const days = [
  { name: "Mon", date: "9", left: 320 },
  { name: "Tue", date: "10", left: 512 },
  { name: "Wed", date: "11", left: 704, today: true },
  { name: "Thu", date: "12", left: 896 },
  { name: "Fri", date: "13", left: 1088 },
];

const miniWeeks = [
  ["1", "2", "3", "4", "5", "6", "7"],
  ["8", "9", "10", "11", "12", "13", "14"],
  ["15", "16", "17", "18", "19", "20", "21"],
  ["22", "23", "24", "25", "26", "27", "28"],
  ["29", "30", "31", "", "", "", ""],
];

const inWeek = new Set(["9", "10", "12", "13"]);

function Chevron({ direction }: { direction: "left" | "right" }) {
  const points = direction === "left" ? "10,3 5,8 10,13" : "6,3 11,8 6,13";
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke="#334155"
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
      <div className={styles.sheet} />
      <div className={styles.todayHead} />
      <div className={styles.divider} />
      { [320, 512, 704, 896, 1088].map((x) => (
        <div key={x} className={styles.vline} style={{ left: x }} />
      ))}
      {hours.map((hour) => (
        <div key={hour.label} className={styles.hline} style={{ top: hour.y }} />
      ))}
      {hours.map((hour) => (
        <div key={`${hour.label}-label`} className={styles.hour} style={{ top: hour.y - 8 }}>
          {hour.label}
        </div>
      ))}
      {days.map((day) => (
        <div key={day.name} className={styles.dayHead} style={{ left: day.left }}>
          <span className={day.today ? styles.dowToday : styles.dow}>{day.name}</span>
          <span className={day.today ? styles.dateToday : styles.dateNum}>{day.date}</span>
        </div>
      ))}
      <div className={styles.review}>Design review</div>
      <div className={styles.interview}>Interview</div>
      <div className={styles.lunch}>Lunch</div>
      <div className={styles.ship}>Ship window</div>
      <div className={styles.now} />

      <aside className={styles.sidebar}>
        <div className={styles.sideMonth}>March 2026</div>
        <div className={styles.miniDow}>
          {["S", "M", "T", "W", "T", "F", "S"].map((label, index) => (
            <span key={`${label}${index}`}>{label}</span>
          ))}
        </div>
        <div className={styles.miniGrid}>
          {miniWeeks.flat().map((day, index) => {
            const tone = day === "11" ? styles.miniToday : inWeek.has(day) ? styles.miniIn : undefined;
            return (
              <span key={index} className={tone}>
                {day}
              </span>
            );
          })}
        </div>
        <div className={styles.calHeading}>Calendars</div>
        <div className={styles.calRow}>
          <span className={`${styles.calDot} ${styles.dotWork}`} />
          Product
        </div>
        <div className={styles.calRow}>
          <span className={`${styles.calDot} ${styles.dotPersonal}`} />
          Personal
        </div>
        <div className={styles.calRow}>
          <span className={`${styles.calDot} ${styles.dotTeam}`} />
          Recruiting
        </div>
      </aside>

      <button className={styles.topToday} type="button">
        Today
      </button>
      <button className={styles.chevron} type="button" aria-label="Previous week">
        <Chevron direction="left" />
      </button>
      <button className={`${styles.chevron} ${styles.chevronNext}`} type="button" aria-label="Next week">
        <Chevron direction="right" />
      </button>
      <h1 className={styles.month}>March 2026</h1>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
