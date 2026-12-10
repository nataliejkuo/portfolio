import { projects } from "../content";
import styles from "./Projects.module.css";

/**
 * Two staggered columns on desktop/tablet (tall + short cards, as in Figma),
 * one column in number order on mobile.
 * Hovering a card shows its summary and role tags (Figma hover variant).
 */
export function Projects() {
  const columns = [1, 2] as const;

  return (
    <section id="work" className={styles.grid} aria-label="selected work">
      {columns.map((col) => (
        <div key={col} className={styles.column}>
          {projects
            .filter((p) => p.column === col)
            .map((project) => (
              <article
                key={project.slug}
                className={styles.item}
                data-size={project.size}
                style={{ order: Number(project.number) }}
              >
                <h2 className={styles.label}>
                  {project.number} {project.title}
                </h2>
                <div className={styles.card}>
                  <img
                    className={styles.image}
                    src={project.image}
                    alt={project.imageAlt}
                    loading={project.number <= "02" ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <div className={styles.overlay}>
                    <p className={styles.description}>{project.description}</p>
                    <p className={styles.tags}>
                      {project.tags.map((tag) => (
                        <span key={tag}>[{tag}]</span>
                      ))}
                    </p>
                  </div>
                </div>
              </article>
            ))}
        </div>
      ))}
    </section>
  );
}
