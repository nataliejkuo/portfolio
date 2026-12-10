import { NavLink, Link } from "react-router-dom";
import { navItems, site } from "../data/site";
import avatar from "../assets/icons/avatar.svg";
import avatarHover from "../assets/icons/avatar-hover.svg";
import speechBubble from "../assets/icons/speech-bubble.svg";
import starSelected from "../assets/icons/star-selected.svg";
import styles from "./Sidebar.module.css";

export function Sidebar() {
  return (
    <header className={styles.sidebar}>
      {/* Figma "icon no hover" → "icon hover": avatar smiles and a speech bubble appears */}
      <Link to="/" className={styles.avatarLink} aria-label="natalie kuo, home">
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
      </Link>

      <nav aria-label="Main">
        <ul className={styles.menu}>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end
                className={({ isActive }) =>
                  [styles.menuItem, isActive ? styles.active : ""].join(" ")
                }
              >
                <span className={styles.star} aria-hidden="true">
                  <img src={starSelected} alt="" width={17.5} height={17.5} />
                </span>
                <span className={styles.menuLabel}>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
