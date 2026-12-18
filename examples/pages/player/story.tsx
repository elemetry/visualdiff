import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "player",
  title: "Music player",
  hue: "red" as const,
  width: 1280,
  height: 800,
};

const albums = [
  { title: "Crimson Hour", artist: "Ada Voss", tone: "rose" },
  { title: "Glass Harbor", artist: "North Room", tone: "blue" },
  { title: "Low Lanterns", artist: "The Meridian", tone: "amber" },
  { title: "North Station", artist: "North Room", tone: "teal" },
  { title: "Paper Moons", artist: "Ada Voss", tone: "violet" },
  { title: "Velvet Static", artist: "The Meridian", tone: "slate" },
] as const;

const queue = [
  { title: "Crimson Hour", artist: "Ada Voss", time: "3:42", current: true },
  { title: "Paper Moons", artist: "Ada Voss", time: "4:05", current: false },
  { title: "Low Lanterns", artist: "The Meridian", time: "3:18", current: false },
  { title: "Glass Harbor", artist: "North Room", time: "2:56", current: false },
  { title: "Static Waltz", artist: "Ada Voss", time: "3:51", current: false },
  { title: "After the Ferry", artist: "The Meridian", time: "4:22", current: false },
] as const;

function HomeIcon() {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <path
        d="M2.75 8.2 9 2.8l6.25 5.4V15a1 1 0 0 1-1 1h-3.4v-4.2H7.15V16H3.75a1 1 0 0 1-1-1V8.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <circle cx="8" cy="8" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11.4 11.4 15.2 15.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Bars() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <rect x="1" y="7" width="3" height="7" rx="1" fill="#be123c" />
      <rect x="6.5" y="3" width="3" height="11" rx="1" fill="#be123c" />
      <rect x="12" y="8" width="3" height="6" rx="1" fill="#be123c" />
    </svg>
  );
}

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.library}>
        <div className={styles.brand}>Lumen</div>
        <div className={styles.rule} />
        <div className={`${styles.nav} ${styles.navOn} ${styles.home}`}>
          <HomeIcon />
          <span>Home</span>
        </div>
        <div className={`${styles.nav} ${styles.search}`}>
          <SearchIcon />
          <span>Search</span>
        </div>
        <div className={styles.section}>Albums</div>
        {albums.map((album, index) => (
          <div key={album.title} className={styles.album} style={{ top: 208 + index * 64 }}>
            <div className={`${styles.swatch} ${styles[album.tone]}`} />
            <div>
              <div className={styles.albumName}>{album.title}</div>
              <div className={styles.albumArtist}>{album.artist}</div>
            </div>
          </div>
        ))}
        <div className={styles.profile}>
          <div className={styles.avatar}>A</div>
          <div>
            <div className={styles.albumName}>Ada Voss</div>
            <div className={styles.albumArtist}>Listener</div>
          </div>
        </div>
      </aside>

      <section className={styles.main}>
        <div className={styles.kicker}>Now playing</div>
        <div className={styles.cover}>
          <svg className={styles.note} viewBox="0 0 64 80" width="96" height="120" aria-hidden="true">
            <ellipse cx="20" cy="62" rx="14" ry="10" transform="rotate(-22 20 62)" fill="#ffe4e6" />
            <rect x="30" y="10" width="5" height="52" rx="1" fill="#ffe4e6" />
            <path d="M35 10c18 6 23 18 18 27-7-6-13-10-18-10V10z" fill="#ffe4e6" />
          </svg>
        </div>
        <h1 className={styles.title}>Crimson Hour</h1>
        <p className={styles.artist}>Ada Voss</p>
        <div className={styles.track}>
          <div className={styles.played} />
        </div>
        <div className={styles.times}>
          <span className={styles.elapsed}>1:24</span>
          <span>3:42</span>
        </div>
        <button className={`${styles.skip} ${styles.prev}`} type="button" aria-label="Previous">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M10.6 3.2 5.2 8l5.4 4.8" fill="none" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button className={styles.play} type="button" aria-label="Play">
          <svg className={styles.playIcon} viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
            <path d="M5 3.2 14.2 9 5 14.8V3.2z" fill="#0b0b10" />
          </svg>
        </button>
        <button className={`${styles.skip} ${styles.next}`} type="button" aria-label="Next">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M5.4 3.2 10.8 8l-5.4 4.8" fill="none" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className={styles.volume}>
          <span>Volume</span>
          <div className={styles.volumeTrack}>
            <div className={styles.volumeFill} />
          </div>
          <span>72</span>
        </div>
        <div className={styles.device}>Playing through this Mac</div>
      </section>

      <aside className={styles.queue}>
        <div className={styles.queueTitle}>Up next</div>
        <div className={styles.queueMeta}>6 tracks · 22 min</div>
        {queue.map((track, index) => (
          <div
            key={track.title}
            className={track.current ? `${styles.row} ${styles.now}` : styles.row}
            style={{ top: 88 + index * 72 }}
          >
            <div className={styles.mark}>{track.current ? <Bars /> : index + 1}</div>
            <div className={styles.rowBody}>
              <div className={styles.rowTitle}>{track.title}</div>
              <div className={styles.rowArtist}>{track.artist}</div>
            </div>
            <div className={styles.rowTime}>{track.time}</div>
          </div>
        ))}
        <div className={styles.autoplay}>Autoplay is off</div>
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
