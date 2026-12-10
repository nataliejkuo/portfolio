import { site } from "../content";
import avatar from "../assets/icons/avatar.svg";
import avatarHover from "../assets/icons/avatar-hover.svg";
import speechBubble from "../assets/icons/speech-bubble.svg";
import starSelected from "../assets/icons/star-selected.svg";
import styles from "./Sidebar.module.css";

export function Sidebar() {
  return (
    <header className={styles.sidebar}>
      {/* Figma "icon no hover" → "icon hover": avatar smiles and a speech bubble appears */}
      <a href="/" className={styles.avatarLink} aria-label="natalie kuo, home">
        <span className={styles.avatar}>
          <img className={styles.avatarDefault} src={avatar} alt="" width={160} height={179} />
          <img className={styles.avatarHover} src={avatarHover} alt="" width={160} height={179} />
        </span>
        <span className={styles.bubble}>
          <img className={styles.bubbleShape} src={speechBubble} alt="" width={173} height={51} />
          <span className={styles.bubbleText}>
            <strong>{site.hiring.title}</strong>
            <span>{site.hiring.body}</span>
          </span>
        </span>
      </a>

      <nav aria-label="Main">
        <ul className={styles.menu}>
          {/* "work" is this page. about + playground aren't built yet, so they're
              plain text for now; turn them into links when those pages exist. */}
          <li>
            <a href="/" aria-current="page" className={`${styles.menuItem} ${styles.active}`}>
              <span className={styles.star} aria-hidden="true">
                <img src={starSelected} alt="" width={17.5} height={17.5} />
              </span>
              <span className={styles.menuLabel}>work</span>
            </a>
          </li>
          {["about", "playground"].map((label) => (
            <li key={label}>
              <span className={styles.menuItem}>
                <span className={styles.star} aria-hidden="true" />
                <span className={styles.menuLabel}>{label}</span>
                <span className="visually-hidden"> (coming soon)</span>
              </span>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
