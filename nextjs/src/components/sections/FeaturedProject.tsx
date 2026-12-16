"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProject } from "@/data/projects";
import { Typography } from "@/components/ui/Typography";
import { OptimizedImage } from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProject() {
  const sectionRef = useRef<HTMLSectionElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (!pinWrapRef.current || !copyRef.current) return;

        ScrollTrigger.create({
          trigger: pinWrapRef.current,
          start: "top top+=72",
          end: "+=55%",
          pin: imageRef.current,
          pinSpacing: true,
          scrub: false,
        });

        gsap.from(copyRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: copyRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from(copyRef.current?.children || [], {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: copyRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      if (imageRef.current) {
        gsap.to(imageRef.current.querySelector("img"), {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proyecto-destacado"
      className="relative overflow-hidden border-t border-outline-variant bg-surface-elevated py-section-sm lg:py-section-lg"
      aria-labelledby="featured-title"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin lg:px-page-margin-lg">
        <div className="flex flex-col gap-gutter-md">
          <Typography variant="label-sm" className="text-primary">
            04 / Proyecto Destacado
          </Typography>
          <h2
            id="featured-title"
            className="font-display text-display-md-mobile text-on-surface lg:text-display-md"
          >
            {featuredProject.title}
          </h2>
        </div>

        <div
          ref={pinWrapRef}
          className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl lg:items-start"
        >
          <div
            ref={imageRef}
            className="relative aspect-[16/11] overflow-hidden border border-outline-variant/80 lg:col-span-7 lg:aspect-[4/5] xl:aspect-[3/4]"
          >
            <OptimizedImage
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/40 via-transparent to-cool-veil/15" />
          </div>

          <div
            ref={copyRef}
            className="flex flex-col gap-gutter-xl lg:col-span-5 lg:pt-gutter-xl"
          >
            <div className="grid grid-cols-2 gap-gutter-lg border-b border-outline-variant/70 pb-gutter-lg sm:grid-cols-3">
              {featuredProject.specs.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-gutter-xs">
                  <Typography variant="label-sm" className="uppercase text-primary">
                    {spec.label}
                  </Typography>
                  <Typography variant="body-md" className="font-medium text-on-surface">
                    {spec.value}
                  </Typography>
                </div>
              ))}
            </div>

            <Typography variant="body-lg" className="text-on-surface-variant text-pretty">
              {featuredProject.description}
            </Typography>

            <Link href="#proyectos">
              <Button variant="primary" size="md" className="w-fit">
                <span className="relative z-10 font-label text-label-lg">Descubrir proyecto</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
