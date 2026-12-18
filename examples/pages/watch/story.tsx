import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "watch",
  title: "Watch page",
  hue: "red" as const,
  width: 1280,
  height: 800,
};

const recommendations = [
  { title: "The grid that stays quiet on a wide screen", meta: "Northwind · 240k views", tone: "toneSlate" },
  { title: "Measure the type, then ship the frame", meta: "Ada Lane · 18k views", tone: "toneTeal" },
  { title: "A control bar with room for the time", meta: "Harbor · 91k views", tone: "toneBlue" },
  { title: "Why this sidebar stays narrow", meta: "Field Notes · 12k views", tone: "toneRust" },
  { title: "Color that never sits on the letters", meta: "Studio North · 64k views", tone: "toneOlive" },
  { title: "Still frames from a moving picture", meta: "Kite & Co · 8.4k views", tone: "toneViolet" },
] as const;

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.4 10.4 L13.5 13.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Page({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.header}>
        <div className={styles.wordmark}>Frame</div>
        <div className={styles.search}>
          <SearchIcon />
          <span>Search</span>
        </div>
        <div className={styles.account}>M</div>
      </header>

      <section className={styles.player}>
        <div className={styles.play} aria-hidden="true">
          <span className={styles.triangle} />
        </div>
        <div className={styles.controls}>
          <div className={styles.track} />
          <div className={styles.played} />
          <div className={styles.time}>12:04 / 28:16</div>
          <div className={styles.hd}>HD</div>
        </div>
      </section>

      <h1 className={styles.title}>Where the picture sits in the frame</h1>
      <p className={styles.views}>1,284,903 views · Dec 12, 2026</p>

      <div className={styles.avatar}>N</div>
      <div className={styles.channelName}>Northwind Studio</div>
      <div className={styles.channelMeta}>128k subscribers</div>
      <button className={styles.subscribe} type="button">
        <span className={styles.subscribeLabel}>Subscribe</span>
      </button>

      <p className={styles.description}>
        A recording of the layout review: how the player sits in the column, where the channel row keeps its one
        action, and why the rail shows six films instead of a scrolling list. Shot in one take, with the timeline left
        where the cut landed.
      </p>

      <aside className={styles.rail}>
        <h2 className={styles.railTitle}>Up next</h2>
        <div className={styles.list}>
          {recommendations.map((video, index) => (
            <div className={styles.rec} key={video.title}>
              <div
                className={
                  index === 0
                    ? `${styles.thumb} ${styles.thumbOn} ${styles[video.tone]}`
                    : `${styles.thumb} ${styles[video.tone]}`
                }
              />
              <div className={styles.recCopy}>
                <p className={styles.recTitle}>{video.title}</p>
                <p className={styles.recMeta}>{video.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export function Before() {
  return <Page styles={beforeStyles} />;
}

export function After() {
  return <Page styles={afterStyles} />;
}
