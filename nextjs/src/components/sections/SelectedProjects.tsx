"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { projects } from "@/data/projects";
import { Typography } from "@/components/ui/Typography";
import { OptimizedImage } from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";
import { ProjectCursor } from "@/components/ui/ProjectCursor";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function SelectedProjects() {
  const sectionRef = useRef<HTMLSectionElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [cursorActive, setCursorActive] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("Ver");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current?.children || [], {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(gridRef.current?.children || [], {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proyectos"
      className="border-t border-outline-variant bg-surface py-section-sm lg:py-section-lg"
      aria-labelledby="projects-title"
    >
      <ProjectCursor active={cursorActive} label={cursorLabel} />

      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-2xl px-page-margin lg:px-page-margin-lg">
        <div
          ref={headerRef}
          className="flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end"
        >
          <div className="flex max-w-2xl flex-col gap-gutter-md">
            <Typography variant="label-sm" className="text-primary">
              03 / Portafolio
            </Typography>
            <h2
              id="projects-title"
              className="font-display text-display-md-mobile text-on-surface text-balance lg:text-display-md"
            >
              Proyectos seleccionados
            </h2>
          </div>

          <Link href="#proyecto-destacado">
            <Button variant="secondary" size="md" className="self-start md:self-auto">
              <span className="font-label text-label-lg">Ver todos los proyectos</span>
            </Button>
          </Link>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 items-start gap-gutter-xl md:grid-cols-12"
        >
          {projects.map((project) => (
            <Link
              key={project.id}
              href="#proyecto-destacado"
              className={cn(
                "project-card group block overflow-hidden",
                project.gridCol.md,
                project.gridCol.lg,
                project.offset?.md,
                project.offset?.lg
              )}
              aria-label={`Ver proyecto: ${project.title}, ${project.location}`}
              onMouseEnter={() => {
                setCursorLabel("Ver");
                setCursorActive(true);
              }}
              onMouseLeave={() => setCursorActive(false)}
            >
              <div
                className={cn(
                  "relative overflow-hidden bg-surface-container",
                  project.aspectRatio
                )}
              >
                <OptimizedImage
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="project-image object-cover will-change-transform"
                />

                <div
                  className="project-mask-wipe absolute inset-0 bg-gradient-to-r from-surface/70 via-surface/35 to-transparent"
                  aria-hidden="true"
                />

                <div className="project-caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-gutter-md p-gutter-lg">
                  <Typography variant="label-sm" className="text-primary uppercase">
                    Ver proyecto
                  </Typography>
                  <span
                    className="inline-flex size-10 items-center justify-center border border-primary/50 bg-surface/80 text-primary backdrop-blur-sm"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md">arrow_outward</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-gutter-md pt-gutter-md">
                <div>
                  <Typography
                    variant="label-sm"
                    className="mb-gutter-xs block uppercase text-primary"
                  >
                    {project.category}
                  </Typography>
                  <Typography
                    variant="headline-md"
                    className="project-title relative inline-block text-on-surface"
                  >
                    {project.title}
                  </Typography>
                </div>
                <Typography
                  variant="body-md"
                  className="project-meta text-on-surface-variant transition-colors duration-[300ms] group-hover:text-primary/80"
                >
                  {project.location}
                </Typography>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
