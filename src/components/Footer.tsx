import { site } from "../data/site";
import footerFace from "../assets/icons/footer-face.svg";
import arrowUp from "../assets/icons/arrow-up.svg";
import arrowUpRight from "../assets/icons/arrow-up-right.svg";
import styles from "./Footer.module.css";

function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  document.getElementById("main")?.focus({ preventScroll: true });
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <img className={styles.face} src={footerFace} alt="" width={397} height={443} />

      <button type="button" className={styles.backToTop} onClick={scrollToTop}>
        <span className={styles.underline}>back to top</span>
        <img src={arrowUp} alt="" width={6.86} height={7.71} />
      </button>

      <p className={styles.copyright}>{site.copyright}</p>

      <ul className={styles.links}>
        <li>
          <a
            className={styles.link}
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.underline}>linkedin</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a className={styles.link} href={site.links.email}>
            <span className={styles.underline}>email</span>
          </a>
        </li>
        <li>
          <a
            className={styles.link}
            href={site.links.resume}
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.underline}>resume</span>
            <img className={styles.arrow} src={arrowUpRight} alt="" width={16} height={16} />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </footer>
  );
}
