import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "files",
  title: "File browser",
  hue: "purple" as const,
  width: 1280,
  height: 800,
};

type Kind = "folder" | "pdf" | "svg" | "png" | "ase" | "zip" | "mp3" | "key" | "md";

const files: { name: string; meta: string; kind: Kind; selected?: boolean }[] = [
  { name: "Brand kit", meta: "12 items", kind: "folder", selected: true },
  { name: "Logos", meta: "8 items", kind: "folder" },
  { name: "Photography", meta: "46 items", kind: "folder" },
  { name: "Campaigns", meta: "5 items", kind: "folder" },
  { name: "Guidelines.pdf", meta: "2.4 MB", kind: "pdf" },
  { name: "Wordmark.svg", meta: "86 KB", kind: "svg" },
  { name: "Cover.png", meta: "4.1 MB", kind: "png" },
  { name: "Palette.ase", meta: "18 KB", kind: "ase" },
  { name: "Social pack.zip", meta: "96 MB", kind: "zip" },
  { name: "Voiceover.mp3", meta: "3.2 MB", kind: "mp3" },
  { name: "Q1 review.key", meta: "54 MB", kind: "key" },
  { name: "Notes.md", meta: "6 KB", kind: "md" },
];

const badgeLabel: Record<Kind, string> = {
  folder: "Folder",
  pdf: "PDF",
  svg: "SVG",
  png: "PNG",
  ase: "ASE",
  zip: "ZIP",
  mp3: "MP3",
  key: "KEY",
  md: "MD",
};

function FolderGlyph({ className }: { className: string }) {
  return (
    <svg className={className} width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#e2e8f0" d="M5 12h10l3 3h17v17H5z" />
      <path fill="#cbd5e1" d="M5 18h30v14H5z" />
    </svg>
  );
}

function FileGlyph({ className }: { className: string }) {
  return (
    <svg className={className} width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#e2e8f0" d="M11 5h13l8 8v22H11z" />
      <path fill="#cbd5e1" d="M24 5v8h8" />
    </svg>
  );
}

function IconFolder() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M1 4h5l1.5 1.5H15V13H1z" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm6.5 1.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM1 13.5C1 11 3.2 9.5 6 9.5s5 1.5 5 4H1zm8.2 0c.1-.7.5-1.4 1.1-2 1.4-.3 3.7.4 4.7 2H9.2z"
      />
    </svg>
  );
}

function IconClock() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm.75 3.5v3.2l2.2 1.3-.75 1.2-2.95-1.75V4.5h1.5z"
      />
    </svg>
  );
}

function IconTrash() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M6 1h4l1 2h3v1.5H2V3h3zm1 4h1.5v7H7zm2.5 0H11v7H9.5zM4 5h1.5v7H4z" />
    </svg>
  );
}

function IconGrid() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M2 2h5v5H2zm7 0h5v5H9zM2 9h5v5H2zm7 0h5v5H9z" />
    </svg>
  );
}

function IconList() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M2 3h2v2H2zm4 0h8v2H6zM2 7h2v2H2zm4 0h8v2H6zM2 11h2v2H2zm4 0h8v2H6z" />
    </svg>
  );
}

function IconUpload() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 11V3M5 6l3-3 3 3M3 13h10"
      />
    </svg>
  );
}

function Stage({ styles }: { styles: typeof beforeStyles }) {
  const badge: Record<Kind, string> = {
    folder: styles.badgeFolder,
    pdf: styles.badgePdf,
    svg: styles.badgeSvg,
    png: styles.badgePng,
    ase: styles.badgeAse,
    zip: styles.badgeZip,
    mp3: styles.badgeMp3,
    key: styles.badgeKey,
    md: styles.badgeMd,
  };

  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path fill="#ffffff" d="M2 3.5h4.2L8 5.5h6V12.5H2z" />
            </svg>
          </span>
          <span className={styles.brandName}>Drive</span>
        </div>
        <nav className={styles.nav} aria-label="Places">
          <div className={`${styles.item} ${styles.itemActive}`}>
            <span className={styles.itemIcon}>
              <IconFolder />
            </span>
            My files
          </div>
          <div className={styles.item}>
            <span className={styles.itemIcon}>
              <IconUsers />
            </span>
            Shared
          </div>
          <div className={styles.item}>
            <span className={styles.itemIcon}>
              <IconClock />
            </span>
            Recent
          </div>
          <div className={styles.item}>
            <span className={styles.itemIcon}>
              <IconTrash />
            </span>
            Trash
          </div>
        </nav>
        <div className={styles.storage}>
          <div className={styles.storageLabel}>Storage</div>
          <div className={styles.meter} aria-hidden="true">
            <div className={styles.meterFill} />
          </div>
          <div className={styles.storageMeta}>82.4 GB of 128 GB</div>
        </div>
      </aside>
      <header className={styles.toolbar}>
        <div className={styles.crumb}>
          <span className={styles.crumbMuted}>Projects</span>
          <span className={styles.crumbSep}>/</span>
          <span className={styles.crumbCurrent}>Brand</span>
        </div>
        <div className={styles.toggle} role="group" aria-label="View">
          <button type="button" className={`${styles.toggleBtn} ${styles.toggleOn}`} aria-label="Grid view">
            <IconGrid />
          </button>
          <button type="button" className={styles.toggleBtn} aria-label="List view">
            <IconList />
          </button>
        </div>
      </header>
      <button type="button" className={styles.upload}>
        <IconUpload />
        <span>Upload</span>
      </button>
      <div className={styles.heading}>
        <h1 className={styles.title}>Brand</h1>
        <p className={styles.subtitle}>12 items · Updated today</p>
      </div>
      <div className={styles.grid}>
        {files.map((file) => (
          <article
            key={file.name}
            className={file.selected ? `${styles.tile} ${styles.selected}` : styles.tile}
          >
            <span className={`${styles.badge} ${badge[file.kind]}`}>{badgeLabel[file.kind]}</span>
            {file.kind === "folder" ? (
              <FolderGlyph className={styles.glyph} />
            ) : (
              <FileGlyph className={styles.glyph} />
            )}
            <div className={styles.name}>{file.name}</div>
            <div className={styles.fileMeta}>{file.meta}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
