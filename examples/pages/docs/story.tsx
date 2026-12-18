import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "docs",
  title: "Documentation article",
  hue: "red" as const,
  width: 1280,
  height: 800,
};

function Page({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden="true" />
          <span className={styles.wordmark}>Fieldguide</span>
        </div>
        <div className={styles.search}>
          <svg className={styles.searchIcon} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M10.5 10.5 L13.5 13.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className={styles.searchText}>Search documentation</span>
          <span className={styles.kbd}>⌘K</span>
        </div>
      </header>

      <nav className={styles.sidebar}>
        <div className={styles.group}>Getting started</div>
        <div className={styles.link}>Introduction</div>
        <div className={styles.linkActive}>Quick start</div>
        <div className={styles.link}>Installation</div>
        <div className={styles.link}>Project layout</div>
        <div className={styles.group}>Guides</div>
        <div className={styles.link}>Authentication</div>
        <div className={styles.link}>Syncing records</div>
        <div className={styles.link}>Environments</div>
        <div className={styles.group}>Reference</div>
        <div className={styles.link}>CLI commands</div>
        <div className={styles.link}>Configuration</div>
        <div className={styles.link}>Errors</div>
      </nav>

      <article className={styles.article}>
        <p className={styles.crumb}>
          Guides <span className={styles.crumbSep}>/</span> Quick start
        </p>
        <h1 className={styles.title}>Create a project</h1>
        <p className={styles.lede}>
          Generate a workspace from your schema and open a local preview.
          <br />
          The commands below match the current Fieldguide CLI.
        </p>
        <h2 className={styles.sectionTitle}>Prerequisites</h2>
        <p className={styles.prose}>
          Install Node.js 20 or newer, then sign in to a workspace where you can create projects.
          <br />
          Credentials stay in the system keychain on this machine.
        </p>
        <div className={styles.code}>
          <div className={styles.codeBar}>
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.codeFile}>terminal</span>
          </div>
          <pre className={styles.codeBody}>{`npm install -g @fieldguide/cli
fieldguide login
fieldguide init warehouse
fieldguide dev --open`}</pre>
        </div>
        <aside className={styles.callout}>
          <p className={styles.calloutTitle}>Check the directory</p>
          <p className={styles.calloutBody}>
            init overwrites fieldguide.config.ts if one is already in this folder.
            <br />
            Commit or copy that file before you continue.
          </p>
        </aside>
        <h2 className={styles.sectionTitle}>Open a preview</h2>
        <p className={styles.prose}>
          fieldguide dev serves the studio on port 4400 and reloads when the schema changes.
          <br />
          Keep that process running while you edit records.
        </p>
      </article>

      <aside className={styles.rail}>
        <p className={styles.railTitle}>On this page</p>
        <div className={styles.railCurrent}>Prerequisites</div>
        <div className={styles.railLink}>Check the directory</div>
        <div className={styles.railLink}>Open a preview</div>
        <div className={styles.railLink}>Configuration</div>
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
