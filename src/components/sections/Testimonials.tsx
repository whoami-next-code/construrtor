"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Typography } from "@/components/ui/Typography";
import { OptimizedImage } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalItems = testimonials.length;

  // Autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      if (!isAnimating) {
        next();
      }
    }, 5000);

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isAnimating]);

  // Pause on hover
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseEnter = () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };

    const handleMouseLeave = () => {
      autoplayRef.current = setInterval(() => {
        if (!isAnimating) {
          next();
        }
      }, 5000);
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isAnimating]);

  const next = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalItems);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, totalItems]);

  const prev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, totalItems]);

  const goTo = useCallback((index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, currentIndex]);

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
    setTouchStart(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      ref={containerRef}
      id="testimonios"
      className="py-section-sm lg:py-section-lg bg-surface-elevated border-t border-outline-variant"
      aria-labelledby="testimonials-title"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-page-margin-lg flex flex-col gap-gutter-2xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <Typography variant="label-sm" className="text-primary">
              06 / Testimonios
            </Typography>
            <h2
              id="testimonials-title"
              className="font-display text-display-md-mobile lg:text-display-md text-on-surface"
            >
              La perspectiva de quienes habitan la obra.
            </h2>
          </div>

          {/* Arrow Navigation */}
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              aria-label="Testimonio anterior"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-outline text-on-surface transition-colors duration-[200ms] hover:border-primary hover:text-primary"
              onClick={prev}
              disabled={isAnimating}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              aria-label="Siguiente testimonio"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-outline text-on-surface transition-colors duration-[200ms] hover:border-primary hover:text-primary"
              onClick={next}
              disabled={isAnimating}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col gap-gutter-lg"
            >
              {/* Quote */}
              <blockquote className="flex flex-col gap-gutter-lg max-w-4xl">
                <div className="flex flex-col gap-gutter-md">
                  <Typography variant="body-lg" className="text-on-surface text-pretty leading-relaxed">
                    &ldquo;{currentTestimonial.quote}&rdquo;
                  </Typography>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline-variant">
                    <div className="flex items-center gap-gutter-sm">
                      <Typography variant="title-md" className="text-on-surface">
                        {currentTestimonial.author}
                      </Typography>
                      <Typography variant="body-md" className="text-on-surface-variant">
                        {currentTestimonial.role}
                      </Typography>
                    </div>
                    <Typography variant="body-md" className="text-on-surface-variant">
                      {currentTestimonial.location}
                    </Typography>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-gutter-xs" aria-label={`Valoración: ${currentTestimonial.rating} de 5 estrellas`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "material-symbols-outlined text-title-md",
                        i < currentTestimonial.rating ? "text-primary" : "text-outline-variant"
                      )}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
              </blockquote>

              {/* Avatar */}
              <div className="flex items-center gap-gutter-md">
                <OptimizedImage
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.avatarAlt}
                  width={80}
                  height={80}
                  className="rounded-full object-cover border border-outline-variant"
                  sizes="80px"
                />
                <div className="flex flex-col">
                  <Typography variant="label-sm" className="text-primary uppercase">
                    Cliente
                  </Typography>
                  <Typography variant="body-md" className="text-on-surface-variant">
                    {currentTestimonial.location}
                  </Typography>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Navigation */}
          <div className="flex items-center justify-center gap-gutter-xs mt-32">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Ir al testimonio ${index + 1}`}
                aria-current={index === currentIndex ? "true" : "false"}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-outline-variant hover:bg-outline"
                )}
                onClick={() => goTo(index)}
                disabled={isAnimating}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}