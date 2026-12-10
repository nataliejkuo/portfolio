import { site } from "./content";
import { Sidebar } from "./components/Sidebar";
import { Projects } from "./components/Projects";
import { Footer } from "./components/Footer";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#main">
        skip to content
      </a>
      <Sidebar />
      <main id="main" tabIndex={-1} className={styles.main}>
        {/* Intro: [natalie] + one-line bio */}
        <section className={styles.intro} aria-labelledby="intro-title">
          <h1 id="intro-title" className={styles.title}>
            [{site.name}]
          </h1>
          <p className={styles.text}>{site.intro}</p>
        </section>
        <Projects />
        <Footer />
      </main>
    </div>
  );
}
