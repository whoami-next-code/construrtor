"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/data/process";
import { Typography } from "@/components/ui/Typography";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef<HTMLSectionElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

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

      gsap.from(stepsRef.current?.children || [], {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: stepsRef.current,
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
      id="proceso"
      className="border-t border-outline-variant bg-surface py-section-sm lg:py-section-lg"
      aria-labelledby="process-title"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-2xl px-page-margin lg:px-page-margin-lg">
        <div ref={headerRef} className="flex max-w-2xl flex-col gap-gutter-md">
          <Typography variant="label-sm" className="text-primary">
            05 / Proceso
          </Typography>
          <h2
            id="process-title"
            className="font-display text-display-md-mobile text-on-surface text-balance lg:text-display-md"
          >
            Metodología precisa de principio a fin.
          </h2>
        </div>

        <div
          ref={stepsRef}
          className="grid grid-cols-1 gap-0 border-t border-outline-variant/70 md:grid-cols-2 lg:grid-cols-5"
        >
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="flex flex-col gap-gutter-md border-b border-outline-variant/70 py-gutter-xl md:border-r md:px-gutter-lg md:first:pl-0 lg:border-b-0 last:md:border-r-0"
            >
              <Typography variant="stat-lg" className="text-primary tabular-nums">
                {step.number}
              </Typography>
              <Typography variant="title-md" className="text-on-surface">
                {step.title}
              </Typography>
              <Typography variant="body-md" className="text-on-surface-variant text-pretty">
                {step.description}
              </Typography>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
