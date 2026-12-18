import afterStyles from "./after.module.css";
import beforeStyles from "./before.module.css";

export const meta = {
  slug: "store",
  title: "Product page",
  hue: "blue" as const,
  width: 1280,
  height: 800,
};

function Garment() {
  return (
    <svg width="220" height="268" viewBox="0 0 200 240" fill="none" aria-hidden="true">
      <path
        d="M70 28c8 20 52 20 60 0l28 14 18-6 10 42-30 14v116H52V92L22 78 32 36l18 6z"
        stroke="#292524"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M86 30c6 12 22 12 28 0" stroke="#292524" strokeWidth="1.5" />
    </svg>
  );
}

const sizes = ["XS", "S", "M", "L", "XL"] as const;

function Page({ styles }: { styles: typeof beforeStyles }) {
  return (
    <div className={styles.stage} data-testid="stage">
      <header className={styles.header}>
        <div className={styles.brand}>Atelier</div>
        <nav className={styles.nav}>
          <span>New</span>
          <span>Apparel</span>
          <span>Home</span>
          <span>Journal</span>
        </nav>
        <div className={styles.bag}>Bag 2</div>
      </header>

      <div className={styles.hero}>
        <Garment />
        <p className={styles.caption}>01 — Stone linen</p>
      </div>
      <div className={styles.thumbs}>
        <div className={`${styles.thumb} ${styles.thumbStone} ${styles.thumbOn}`} />
        <div className={`${styles.thumb} ${styles.thumbSand}`} />
        <div className={`${styles.thumb} ${styles.thumbInk}`} />
        <div className={`${styles.thumb} ${styles.thumbWine}`} />
      </div>

      <p className={styles.kicker}>New</p>
      <h1 className={styles.name}>Relaxed linen shirt</h1>
      <p className={styles.detail}>Washed linen, regular fit</p>
      <p className={styles.price}>$168</p>

      <p className={styles.colorLabel}>Color — Stone</p>
      <div className={styles.swatches}>
        <span className={`${styles.swatch} ${styles.stone} ${styles.selected}`} />
        <span className={`${styles.swatch} ${styles.ink}`} />
        <span className={`${styles.swatch} ${styles.wine}`} />
        <span className={`${styles.swatch} ${styles.sand}`} />
      </div>

      <p className={styles.sizeLabel}>Size — M</p>
      <div className={styles.sizes}>
        {sizes.map((size) => (
          <span key={size} className={size === "M" ? `${styles.pill} ${styles.pillOn}` : styles.pill}>
            {size}
          </span>
        ))}
      </div>

      <div className={styles.qty}>
        <span>−</span>
        <span>1</span>
        <span>+</span>
      </div>

      <button className={styles.add} type="button">
        <span className={styles.addLabel}>Add to bag</span>
      </button>
      <p className={styles.note}>Complimentary ground shipping. Delivered in 3–5 days.</p>

      <div className={styles.accordion}>
        <div className={styles.row}>
          <span>Details</span>
          <span>+</span>
        </div>
        <div className={styles.row}>
          <span>Care</span>
          <span>+</span>
        </div>
        <div className={`${styles.row} ${styles.rowLast}`}>
          <span>Shipping</span>
          <span>+</span>
        </div>
      </div>
    </div>
  );
}

export function Before() {
  return <Page styles={beforeStyles} />;
}

export function After() {
  return <Page styles={afterStyles} />;
}
