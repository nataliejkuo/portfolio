import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import styles from "./ComingSoon.module.css";

type Props = {
  title?: string;
};

/**
 * Temporary page so every link on the home page goes somewhere.
 * Replace with the real about, playground and case study pages.
 */
export function ComingSoon({ title }: Props) {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const heading = title ?? project?.title ?? "page not found";

  return (
    <section className={styles.wrap} aria-labelledby="page-title">
      <h1 id="page-title" className={styles.title}>
        [{heading}]
      </h1>
      <p className={styles.text}>this page is still in the works.</p>
      <Link to="/" className={styles.back}>
        ← back to work
      </Link>
    </section>
  );
}
