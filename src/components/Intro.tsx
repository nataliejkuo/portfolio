import { site } from "../data/site";
import styles from "./Intro.module.css";

export function Intro() {
  return (
    <section className={styles.intro} aria-labelledby="intro-title">
      <h1 id="intro-title" className={styles.title}>
        [{site.name}]
      </h1>
      <p className={styles.text}>{site.intro}</p>
    </section>
  );
}
