import type { Project } from "@/data/content";
import { PixelReveal } from "@/components/effects";
import styles from "./Projects.module.css";
import ProjectMedia from "@/components/ui/ProjectMedia";

export default function ProjectCard(project: Project) {
  const { title, tag, year } = project;
  return (
    <article className={styles.card}>
      <div className={styles.preview}>
        <PixelReveal color="#141414" style={{ position: "absolute", inset: 0 }}>
          <ProjectMedia project={project} className={styles.previewCover} croppedClassName={styles.previewCropped} />
        </PixelReveal>
      </div>

      <div className={styles.meta}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.tag}>
          {tag} · {year}
        </p>
      </div>
    </article>
  );
}
