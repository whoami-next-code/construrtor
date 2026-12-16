"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OptimizedImage } from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";
import { Typography } from "@/components/ui/Typography";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLSectionElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (parallaxImgRef.current) {
        gsap.to(parallaxImgRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      const titleInners = titleRef.current?.querySelectorAll(".reveal-line-inner");
      const subtitleInners = subtitleRef.current?.querySelectorAll(".reveal-line-inner");

      gsap.from(titleInners || [], {
        yPercent: 110,
        duration: 1.25,
        stagger: 0.14,
        ease: "power3.out",
        delay: 0.25,
      });

      gsap.from(subtitleInners || [], {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.7,
      });

      gsap.from(ctaRef.current?.children || [], {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.95,
      });

      gsap.from(statsRef.current?.children || [], {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        delay: 1.15,
      });

      gsap.to(scrollIndicatorRef.current, {
        y: 8,
        opacity: 0.45,
        duration: 1.6,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2.2,
      });

      const statNumbers = statsRef.current?.querySelectorAll(".stat-number");
      statNumbers?.forEach((el) => {
        const endValue = parseInt(el.getAttribute("data-value") || "0", 10);
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: endValue,
            duration: 2.2,
            ease: "power2.out",
            snap: { textContent: 1 },
            delay: 1.3,
          }
        );
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden lg:justify-end"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 z-0">
        <OptimizedImage
          ref={parallaxImgRef}
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Residencia contemporánea de lujo al atardecer con arquitectura de hormigón, piedra travertino y ventanales iluminados"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-cool-veil/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/50 via-transparent to-cool-veil/20" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-gutter-xl px-page-margin py-28 lg:gap-gutter-2xl lg:px-page-margin-lg lg:pb-[11vh] lg:pt-32">
        <div className="flex max-w-3xl flex-col gap-gutter-md lg:max-w-5xl lg:gap-gutter-lg">
          <Typography variant="label-sm" className="text-primary">
            Arquitectura Contemporánea &amp; Diseño de Interiores
          </Typography>

          <h1
            ref={titleRef}
            id="hero-title"
            className="font-display text-display-lg-mobile text-on-surface text-balance lg:text-display-lg"
          >
            <span className="reveal-line">
              <span className="reveal-line-inner">DESIGNING SPACES.</span>
            </span>
            <span className="reveal-line">
              <span className="reveal-line-inner">DEFINING EXPERIENCES.</span>
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="max-w-xl font-body text-body-lg text-on-surface/90 text-pretty"
          >
            <span className="reveal-line">
              <span className="reveal-line-inner">
                Arquitectura e interiores diseñados para trascender.
              </span>
            </span>
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <Link href="#proyectos">
              <Button variant="primary" size="lg">
                <span className="relative z-10 font-label text-label-lg">Explorar proyectos</span>
              </Button>
            </Link>
            <Link href="#nosotros">
              <Button variant="secondary" size="lg">
                <span className="font-label text-label-lg">Conocer el estudio</span>
              </Button>
            </Link>
          </div>
        </div>

        <div
          ref={statsRef}
          className="grid max-w-3xl grid-cols-2 gap-gutter-lg border-t border-outline-variant/60 pt-gutter-lg sm:grid-cols-3 lg:pt-gutter-xl"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span
              className="stat-number font-stat text-stat-lg-mobile text-on-surface tabular-nums lg:text-stat-lg"
              data-value={18}
            >
              18+
            </span>
            <Typography variant="body-md" className="text-on-surface-variant">
              Años de trayectoria
            </Typography>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span
              className="stat-number font-stat text-stat-lg-mobile text-on-surface tabular-nums lg:text-stat-lg"
              data-value={140}
            >
              140+
            </span>
            <Typography variant="body-md" className="text-on-surface-variant">
              Proyectos realizados
            </Typography>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span
              className="stat-number font-stat text-stat-lg-mobile text-primary tabular-nums lg:text-stat-lg"
              data-value={12}
            >
              12
            </span>
            <Typography variant="body-md" className="text-on-surface-variant">
              Premios internacionales
            </Typography>
          </div>
        </div>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-gutter-lg left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-gutter-sm text-on-surface-variant/55 lg:flex"
        aria-hidden="true"
      >
        <Typography variant="label-sm" className="uppercase tracking-widest">
          Descubrir
        </Typography>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
