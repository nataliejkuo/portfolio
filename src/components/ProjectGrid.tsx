import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectGrid.module.css";

/**
 * Two staggered columns on desktop/tablet (tall + short cards, as in Figma),
 * one column in number order on mobile.
 */
export function ProjectGrid() {
  const columns = [1, 2] as const;

  return (
    <section id="work" className={styles.grid} aria-label="selected work">
      {columns.map((col) => (
        <div key={col} className={styles.column}>
          {projects
            .filter((p) => p.column === col)
            .map((project) => (
              <div
                key={project.slug}
                className={styles.cell}
                style={{ order: Number(project.number) }}
              >
                <ProjectCard project={project} eager={project.number <= "02"} />
              </div>
            ))}
        </div>
      ))}
    </section>
  );
}
