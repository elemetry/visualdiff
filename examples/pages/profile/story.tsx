import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "profile",
  title: "Profile",
  hue: "red" as const,
  width: 1280,
  height: 800,
};

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.4 10.4 L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M9 2.5 a4 4 0 0 1 4 4 v2.2 l1.2 2.3 H3.8 L5 8.7 V6.5 a4 4 0 0 1 4-4 z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M7.4 14.2 a1.6 1.6 0 0 0 3.2 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <rect x="2.25" y="4" width="13.5" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 5.2 L9 10 L15 5.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M7 1.5 a3.6 3.6 0 0 1 3.6 3.6 c0 2.6-3.6 7.4-3.6 7.4 S3.4 7.7 3.4 5.1 A3.6 3.6 0 0 1 7 1.5 z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="7" cy="5.1" r="1.2" fill="currentColor" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 13.2 L3.4 8.7 a2.8 2.8 0 0 1 4-4 L8 5.2 l.6-.5 a2.8 2.8 0 0 1 4 4 z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3 3.5 h10 v7.2 H6.2 L3 13 z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8 h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 4.5 L12.2 8 L8 11.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Profile({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.nav}>
        <div className={styles.wordmark}>Harbor</div>
        <div className={styles.search}>
          <span className={styles.searchIcon}>
            <SearchIcon />
          </span>
          <span>Search Harbor</span>
        </div>
        <div className={styles.navIcons}>
          <span className={styles.iconBtn} aria-hidden="true">
            <BellIcon />
          </span>
          <span className={styles.iconBtn} aria-hidden="true">
            <MailIcon />
          </span>
          <span className={styles.navAvatar}>AL</span>
        </div>
      </header>

      <div className={styles.banner} />

      <div className={styles.avatarRing}>
        <div className={styles.avatar}>AL</div>
      </div>

      <h1 className={styles.name}>Ava Lind</h1>
      <div className={styles.handle}>@avalind</div>
      <button className={styles.follow} type="button">
        Follow
      </button>

      <p className={styles.bio}>
        Product designer at Northline. I sketch harbor maps, collect ferry tickets, and write about small interfaces that stay out of the way.
      </p>
      <div className={styles.location}>
        <PinIcon />
        <span>San Francisco</span>
      </div>
      <div className={styles.stats}>
        <span className={styles.stat}>
          <b>186</b> posts
        </span>
        <span className={styles.stat}>
          <b>12,408</b> followers
        </span>
        <span className={styles.stat}>
          <b>347</b> following
        </span>
      </div>

      <div className={styles.tabs}>
        <span className={styles.tabActive}>Posts</span>
        <span className={styles.tab}>Replies</span>
        <span className={styles.tab}>Media</span>
      </div>

      <article className={styles.cardAccent}>
        <div className={styles.postHead}>
          <div className={styles.mini}>AL</div>
          <div>
            <div className={styles.postName}>Ava Lind</div>
            <div className={styles.postMeta}>@avalind · 2h</div>
          </div>
        </div>
        <p className={styles.postText}>
          The morning ferry was late, and the light on the pier was perfect anyway. Red hull, wet planks, and a quiet half hour before the crowd.
        </p>
        <div className={styles.reactions}>
          <span className={styles.reaction}>
            <HeartIcon /> 248
          </span>
          <span className={styles.reaction}>
            <CommentIcon /> 36
          </span>
          <span className={styles.reaction}>
            <ShareIcon /> 19
          </span>
        </div>
        <div className={styles.comment}>Write a comment</div>
      </article>

      <article className={styles.card}>
        <div className={styles.postHead}>
          <div className={styles.mini}>AL</div>
          <div>
            <div className={styles.postName}>Ava Lind</div>
            <div className={styles.postMeta}>@avalind · 1d</div>
          </div>
        </div>
        <p className={styles.postText}>
          This week’s reading is all wayfinding. If you still trust a paper city map in the rain, I want to know which one.
        </p>
        <div className={styles.reactions}>
          <span className={styles.reaction}>
            <HeartIcon /> 91
          </span>
          <span className={styles.reaction}>
            <CommentIcon /> 14
          </span>
          <span className={styles.reaction}>
            <ShareIcon /> 4
          </span>
        </div>
        <div className={styles.comment}>Write a comment</div>
      </article>
    </div>
  );
}

export function Before() {
  return <Profile styles={beforeStyles} />;
}

export function After() {
  return <Profile styles={afterStyles} />;
}
