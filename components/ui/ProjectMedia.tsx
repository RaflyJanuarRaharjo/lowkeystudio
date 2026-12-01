"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/content";

type Props = {
  project: Project;
  /** Class untuk gambar/video yang memenuhi kotak (object-fit: cover) */
  className: string;
  /** Class kalau project punya `crop` (gambar diposisikan manual) */
  croppedClassName?: string;
  alt?: string;
};

/**
 * Media project: video (kalau ada `video`) atau gambar.
 * Video otomatis main tanpa suara & berulang, dan hanya diputar saat terlihat di layar.
 */
export default function ProjectMedia({ project, className, croppedClassName, alt }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (project.video) {
    return (
      <video
        ref={videoRef}
        className={className}
        src={project.video}
        poster={project.image}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt ?? project.title}
      />
    );
  }

  const cropped = project.crop && croppedClassName;
  return (
    <img
      src={project.image}
      alt={alt ?? project.title}
      className={cropped ? croppedClassName : className}
      style={cropped ? project.crop : undefined}
    />
  );
}
