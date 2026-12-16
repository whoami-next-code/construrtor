"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OptimizedImage } from "@/components/ui/Image";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLSectionElement>(null);
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const statCardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column reveal
      gsap.from(leftColumnRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: leftColumnRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Right column image reveal
      gsap.from(imageRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rightColumnRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating card reveal
      gsap.from(floatingCardRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.3,
        scrollTrigger: {
          trigger: rightColumnRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Subtle parallax on image
      if (imageRef.current) {
        gsap.to(imageRef.current.querySelector("img"), {
          yPercent: 15,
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
      id="nosotros"
      className="py-section-sm lg:py-section-lg bg-surface border-t border-outline-variant"
      aria-labelledby="about-title"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-page-margin-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
        {/* Left Column: Editorial Narrative & 3 Pillars */}
        <div
          ref={leftColumnRef}
          className="lg:col-span-6 flex flex-col gap-gutter-2xl"
        >
          <div className="flex flex-col gap-gutter-md">
            <Typography variant="label-sm" className="text-primary">
              01 / Nosotros
            </Typography>
            <h2
              id="about-title"
              className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance"
            >
              Arquitectura que dialoga con la luz, el silencio y la materia.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <Typography variant="body-lg" className="text-on-surface-variant text-pretty">
              Constructer concibe cada obra como una pieza irrepetible. Desde residencias privadas hasta espacios culturales y corporativos, unimos rigor constructivo con una sensibilidad serena hacia los materiales naturales.
            </Typography>
            <Typography variant="body-md" className="text-on-surface-variant text-pretty">
              Nuestra filosofía parte de la proporción honesta: eliminar lo superfluo para revelar la calma espacial, la precisión artesanal y el carácter atemporal de cada lugar.
            </Typography>
          </div>

          {/* Three Pillars */}
          <div
            ref={pillarsRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-outline-variant"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                tune
              </span>
              <Typography variant="title-md" className="text-on-surface">
                Diseño personalizado
              </Typography>
              <Typography variant="body-md" className="text-on-surface-variant">
                Cada proyecto responde al estilo de vida y al entorno único del cliente.
              </Typography>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                lightbulb
              </span>
              <Typography variant="title-md" className="text-on-surface">
                Innovación
              </Typography>
              <Typography variant="body-md" className="text-on-surface-variant">
                Soluciones estructurales contemporáneas y eficiencia pasiva integrada.
              </Typography>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                verified
              </span>
              <Typography variant="title-md" className="text-on-surface">
                Excelencia
              </Typography>
              <Typography variant="body-md" className="text-on-surface-variant">
                Control milimétrico del detalle desde el trazo inicial hasta la entrega.
              </Typography>
            </div>
          </div>

          {/* Highlighted Stat */}
          <div
            ref={statCardRef}
            className="flex items-center gap-gutter-lg bg-surface-container border border-outline-variant p-gutter-lg rounded-[2px]"
          >
            <Typography variant="stat-lg" className="text-primary tabular-nums">
              18+
            </Typography>
            <Typography variant="body-md" className="text-on-surface">
              Años creando residencias e interiores de alto nivel en Europa y América Latina.
            </Typography>
          </div>
        </div>

        {/* Right Column: Large Interior Photograph */}
        <div
          ref={rightColumnRef}
          className="lg:col-span-6 relative"
        >
          <div
            ref={imageRef}
            className="relative overflow-hidden rounded-[2px] border border-outline-variant aspect-[3/4]"
          >
            <OptimizedImage
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
              alt="Interior arquitectónico de doble altura con muros de travertino, escalera escultórica de roble oscuro e iluminación cálida"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>
          <div
            ref={floatingCardRef}
            className="mt-gutter-md lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-6 bg-surface-container border border-outline-variant p-gutter-lg max-w-xs rounded-[2px]"
          >
            <Typography variant="label-sm" className="text-primary uppercase mb-gutter-xs block">
              Construcción & Diseño
            </Typography>
            <Typography variant="body-md" className="text-on-surface">
              Piedra natural, maderas nobles y luz cenital en equilibrio arquitectónico.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
}