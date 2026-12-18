import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "users",
  title: "Members admin",
  hue: "blue" as const,
  width: 1280,
  height: 800,
};

const nav = [
  { label: "Home", place: "navHome", active: false },
  { label: "Users", place: "navUsers", active: true },
  { label: "Audit", place: "navAudit", active: false },
  { label: "Permissions", place: "navPermissions", active: false },
] as const;

const members = [
  { initials: "MC", name: "Maya Chen", email: "maya.chen@northwind.io", role: "Owner", status: "Active", tone: "active", seen: "2 minutes ago", avatar: "#e2e8f0" },
  { initials: "AS", name: "Andre Silva", email: "andre.silva@northwind.io", role: "Admin", status: "Active", tone: "active", seen: "18 minutes ago", avatar: "#fde68a" },
  { initials: "PN", name: "Priya Nair", email: "priya.nair@northwind.io", role: "Admin", status: "Active", tone: "active", seen: "1 hour ago", avatar: "#bbf7d0" },
  { initials: "JE", name: "Jonah Ellis", email: "jonah.ellis@northwind.io", role: "Member", status: "Away", tone: "away", seen: "3 hours ago", avatar: "#fecdd3" },
  { initials: "LV", name: "Lena Vogel", email: "lena.vogel@northwind.io", role: "Member", status: "Active", tone: "active", seen: "Yesterday", avatar: "#ddd6fe" },
  { initials: "CO", name: "Chris Okonkwo", email: "chris.okonkwo@northwind.io", role: "Billing", status: "Invited", tone: "invited", seen: "Pending", avatar: "#fed7aa" },
  { initials: "HB", name: "Hannah Brooks", email: "hannah.brooks@northwind.io", role: "Member", status: "Active", tone: "active", seen: "4 days ago", avatar: "#bae6fd" },
  { initials: "OF", name: "Omar Farouk", email: "omar.farouk@northwind.io", role: "Viewer", status: "Active", tone: "active", seen: "12 days ago", avatar: "#e7e5e4" },
] as const;

const pillClass = {
  active: "pillActive",
  away: "pillAway",
  invited: "pillInvited",
} as const;

function Stage({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <aside className={styles.sidebar}>
        <div className={styles.mark}>N</div>
        <div className={styles.brand}>Northwind</div>
        <div className={styles.navLabel}>Workspace</div>
        {nav.map((item) => (
          <div
            key={item.label}
            className={`${styles.navItem} ${styles[item.place]} ${item.active ? styles.navActive : ""}`}
          >
            <span className={item.active ? styles.dotOn : styles.dot} />
            {item.label}
          </div>
        ))}
        <div className={styles.sideFoot}>Signed in as Maya Chen</div>
      </aside>

      <header className={styles.topbar}>
        <div className={styles.crumb}>Directory</div>
        <div className={styles.accountAvatar}>MC</div>
        <div className={styles.account}>Maya Chen</div>
      </header>

      <h1 className={styles.title}>Members</h1>
      <p className={styles.lede}>8 people with access to Northwind</p>

      <input
        className={styles.search}
        placeholder="Search by name or email"
        aria-label="Search members"
        readOnly
      />
      <div className={`${styles.chip} ${styles.chipAll}`}>All</div>
      <div className={`${styles.chip} ${styles.chipAdmins}`}>Admins</div>
      <div className={`${styles.chip} ${styles.chipInvited}`}>Invited</div>
      <button type="button" className={styles.invite}>
        Invite
      </button>

      <section className={styles.table}>
        <div className={styles.head}>
          <span className={`${styles.col} ${styles.colMember}`}>Member</span>
          <span className={`${styles.col} ${styles.colEmail}`}>Email</span>
          <span className={`${styles.col} ${styles.colRole}`}>Role</span>
          <span className={`${styles.col} ${styles.colStatus}`}>Status</span>
          <span className={`${styles.col} ${styles.colSeen}`}>Last active</span>
        </div>
        {members.map((member, index) => (
          <div
            key={member.email}
            className={index === members.length - 1 ? styles.rowLast : styles.row}
            style={{ top: 44 + index * 52 }}
          >
            <span className={styles.avatar} style={{ background: member.avatar }}>
              {member.initials}
            </span>
            <span className={styles.name}>{member.name}</span>
            <span className={styles.email}>{member.email}</span>
            <span className={styles.role}>{member.role}</span>
            <span className={`${styles.pill} ${styles[pillClass[member.tone]]}`}>{member.status}</span>
            <span className={styles.seen}>{member.seen}</span>
          </div>
        ))}
        <footer className={styles.pager}>
          <div className={styles.pagerMeta}>Showing 1–8 of 8</div>
          <div className={styles.pagePrev}>Previous</div>
          <div className={styles.pageCurrent}>1</div>
          <div className={styles.pageNext}>Next</div>
        </footer>
      </section>
    </div>
  );
}

export function Before() {
  return <Stage styles={beforeStyles} />;
}

export function After() {
  return <Stage styles={afterStyles} />;
}
