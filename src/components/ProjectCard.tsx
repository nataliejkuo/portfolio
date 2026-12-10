import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import styles from "./ProjectCard.module.css";

type Props = {
  project: Project;
  /** Lazy-load cards below the fold */
  eager?: boolean;
};

export function ProjectCard({ project, eager = false }: Props) {
  const descId = `${project.slug}-desc`;

  return (
    <article className={styles.item} data-size={project.size}>
      <h2 className={styles.label}>
        {project.number} {project.title}
      </h2>

      <Link
        to={`/work/${project.slug}`}
        className={styles.card}
        aria-label={`view ${project.title} case study`}
        aria-describedby={descId}
      >
        <img
          className={styles.image}
          src={project.image}
          alt={project.imageAlt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />

        {/* Figma hover variant: solid blue panel with summary + role tags */}
        <span className={styles.overlay}>
          <span id={descId} className={styles.description}>
            {project.description}
          </span>
          <span className={styles.tags}>
            {project.tags.map((tag) => (
              <span key={tag}>[{tag}]</span>
            ))}
          </span>
        </span>
      </Link>
    </article>
  );
}
