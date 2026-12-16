"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import { Typography } from "@/components/ui/Typography";

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const sectionRef = useRef<HTMLSectionElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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

      gsap.from(listRef.current?.children || [], {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: listRef.current,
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
      id="servicios"
      className="border-t border-outline-variant bg-surface-elevated py-section-sm lg:py-section-lg"
      aria-labelledby="services-title"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-2xl px-page-margin lg:px-page-margin-lg">
        <div
          ref={headerRef}
          className="flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end"
        >
          <div className="flex max-w-2xl flex-col gap-gutter-md">
            <Typography variant="label-sm" className="text-primary">
              02 / Servicios
            </Typography>
            <h2
              id="services-title"
              className="font-display text-display-md-mobile text-on-surface text-balance lg:text-display-md"
            >
              Disciplinas integradas bajo una sola dirección creativa.
            </h2>
          </div>
          <Typography variant="body-md" className="max-w-md text-on-surface-variant text-pretty">
            Abordamos cada encargo de forma integral, unificando arquitectura, interiorismo y
            ejecución técnica.
          </Typography>
        </div>

        <div ref={listRef} className="flex flex-col">
          {services.map((service) => (
            <article
              key={service.id}
              className="group grid grid-cols-1 items-baseline gap-gutter-md border-b border-outline-variant/70 py-gutter-xl transition-colors duration-[200ms] first:border-t first:border-outline-variant/70 hover:border-primary/40 md:grid-cols-12"
            >
              <Typography
                variant="stat-md"
                className="text-primary tabular-nums md:col-span-1"
              >
                {service.number}
              </Typography>
              <Typography
                variant="headline-md"
                className="text-on-surface transition-colors duration-[200ms] group-hover:text-primary md:col-span-4"
              >
                {service.title}
              </Typography>
              <Typography
                variant="body-md"
                className="text-on-surface-variant text-pretty md:col-span-7"
              >
                {service.description}
              </Typography>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
