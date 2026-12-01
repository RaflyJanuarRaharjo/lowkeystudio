import Link from "next/link";
import { CONVERSATIONS, PEOPLE, type Project } from "@/data/content";
import type { CaseStudy as CaseStudyData } from "@/data/caseStudies";
import {
  FadeIn,
  Parallax,
  PixelReveal,
  ScrambleText,
  ScrollRevealText,
} from "@/components/effects";
import ReadingProgress from "./ReadingProgress";
import styles from "./CaseStudy.module.css";
import ProjectMedia from "@/components/ui/ProjectMedia";

type Props = {
  project: Project;
  study: CaseStudyData;
  next: Project;
};

// Review klien diambil dari percakapan di section Testimoni
function getReview(personKey?: string) {
  if (!personKey) return null;
  const convo = CONVERSATIONS.find((c) => c.client === personKey);
  const review = convo?.messages.find((m) => m.kind === "review");
  const person = PEOPLE[personKey];
  if (!review || review.kind !== "review" || !person) return null;
  return { text: review.text, person };
}

export default function CaseStudy({ project, study, next }: Props) {
  const review = getReview(study.testimonial);
  const meta = [
    { label: "Client", value: study.client },
    { label: "Services", value: study.services.join(", ") },
    { label: "Year", value: String(project.year) },
    { label: "Timeline", value: study.timeline },
  ];

  return (
    <article className={styles.page}>
      <ReadingProgress />

      {/* ---------- Hero ---------- */}
      <header className={`container ${styles.hero}`}>
        {/* Kiri: tombol kembali, kanan: judul project */}
        <div className={styles.heroTop}>
          <FadeIn>
            <Link href="/work" className={styles.back}>
              All work
            </Link>
          </FadeIn>

          <div>
            {/* Logo / app icon project (kalau ada) */}
            {project.logo && (
              <FadeIn>
                <img
                  src={project.logo}
                  alt={`${project.title} logo`}
                  className={styles.logo}
                />
              </FadeIn>
            )}
            <p className={styles.eyebrow}>
              {project.tag} · {project.year}
            </p>
            <ScrambleText
              as="h1"
              text={project.title}
              className={styles.title}
            />
            <FadeIn delay={200}>
              <p className={styles.tagline}>{project.tagline}</p>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={350}>
          <dl className={styles.meta}>
            {meta.map((m) => (
              <div key={m.label} className={styles.metaItem}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </header>

      {/* ---------- Cover ---------- */}
      <div className="container">
        {study.coverVideo ? (
          // Video khusus study case: tampil utuh sesuai rasionya (tanpa parallax supaya tidak terpotong)
          <div
            className={styles.cover}
            style={{ aspectRatio: study.coverVideo.aspect ?? "16 / 9" }}
          >
            <PixelReveal color="#0a0a0a" className={styles.fill}>
              <ProjectMedia
                project={{
                  ...project,
                  video: study.coverVideo.src,
                  image: study.coverVideo.poster,
                }}
                className={styles.imgCover}
              />
            </PixelReveal>
          </div>
        ) : (
          <div className={styles.cover}>
            <Parallax speed={0.06} className={styles.coverParallax}>
              <PixelReveal color="#0a0a0a" className={styles.fill}>
                <ProjectMedia
                  project={project}
                  className={styles.imgCover}
                  croppedClassName={styles.imgCropped}
                />
              </PixelReveal>
            </Parallax>
          </div>
        )}
      </div>

      {/* ---------- Penjelasan case: Overview → Challenge → Outcome ---------- */}
      <section className={`container ${styles.row}`}>
        <h2 className={styles.label}>Overview</h2>
        <div className={styles.story}>
          {study.overview.map((text, i) => (
            <FadeIn key={i} delay={i * 80}>
              <p className={styles.storyText}>{text}</p>
            </FadeIn>
          ))}
          {study.link && (
            <FadeIn delay={200}>
              <a
                href={study.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.visit}
              >
                {study.link.label}
              </a>
            </FadeIn>
          )}
        </div>
      </section>

      <section className={`container ${styles.row}`}>
        <h2 className={styles.label}>Challenge</h2>
        <div className={styles.story}>
          {study.challenge.map((text, i) => (
            <FadeIn key={i} delay={i * 80}>
              <p className={styles.storyText}>{text}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className={`container ${styles.row}`}>
        <h2 className={styles.label}>Outcome</h2>
        <div className={styles.story}>
          {study.outcome.map((text, i) => (
            <FadeIn key={i} delay={Math.min(i, 3) * 80}>
              <p className={styles.storyText}>{text}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ---------- Gallery (tampil kalau diisi) ---------- */}
      {study.gallery.length > 0 && (
        <section
          className={`container ${styles.gallery}`}
          aria-label="Project images"
        >
          {study.gallery.map((img, i) => (
            <figure
              key={i}
              className={`${styles.shot} ${img.span === "full" ? styles.shotFull : styles.shotHalf}`}
            >
              <PixelReveal
                color="#0a0a0a"
                className={styles.fill}
                delay={(i % 2) * 120}
              >
                <img
                  src={img.src ?? project.image}
                  alt={img.alt}
                  className={styles.imgCover}
                  style={{
                    objectPosition: img.focus,
                    transform: img.zoom ? `scale(${img.zoom})` : undefined,
                    transformOrigin: img.focus,
                  }}
                />
              </PixelReveal>
            </figure>
          ))}
        </section>
      )}

      {/* ---------- Results (tampil kalau diisi) ---------- */}
      {study.results.length > 0 && (
        <section className={`container ${styles.row}`}>
          <p className={styles.label}>Results</p>
          <div className={styles.results}>
            {study.results.map((r, i) => (
              <FadeIn key={r.label} delay={i * 120} className={styles.result}>
                <p className={styles.resultValue}>{r.value}</p>
                <p className={styles.resultLabel}>{r.label}</p>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Testimoni klien (tampil kalau ada) ---------- */}
      {review && (
        <section className={`container ${styles.row}`}>
          <p className={styles.label}>Client words</p>
          <FadeIn as="figure" className={styles.quote}>
            <blockquote className={styles.quoteText}>
              “{review.text}”
            </blockquote>
            <figcaption className={styles.quoteBy}>
              {review.person.photo ? (
                <img
                  src={review.person.photo}
                  alt=""
                  className={styles.quoteAvatar}
                />
              ) : (
                <span
                  className={styles.quoteAvatar}
                  style={{ background: review.person.color }}
                >
                  {review.person.initial}
                </span>
              )}
              <span>
                <span className={styles.quoteName}>{review.person.name}</span>
                <span className={styles.quoteRole}>
                  {review.person.company}
                </span>
              </span>
            </figcaption>
          </FadeIn>
        </section>
      )}

      {/* ---------- CTA ---------- */}
      <section className={`container ${styles.ctaWrap}`}>
        <FadeIn className={styles.cta}>
          <p className={styles.ctaTitle}>Have a project like this in mind?</p>
          <Link href="/#contact" className={styles.ctaButton}>
            Start a project
          </Link>
        </FadeIn>
      </section>

      {/* ---------- Next project (tidak tampil kalau cuma ada 1 project) ---------- */}
      {next.slug !== project.slug && (
        <section className={`container ${styles.nextWrap}`}>
          <Link href={`/work/${next.slug}`} className={styles.next}>
            <div>
              <p className={styles.label}>Next project</p>
              <p className={styles.nextTitle}>{next.title}</p>
              <p className={styles.nextMeta}>
                {next.tag} · {next.year}
              </p>
            </div>
            <div className={styles.nextImage}>
              <ProjectMedia
                project={next}
                alt=""
                className={styles.imgCover}
                croppedClassName={styles.imgCropped}
              />
            </div>
          </Link>
        </section>
      )}
    </article>
  );
}
