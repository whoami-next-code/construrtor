"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { navigationItems, mobileNavigationItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header
        id="site-header"
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-colors duration-[200ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]",
          isScrolled
            ? "border-b border-outline-variant/80 bg-surface/90 backdrop-blur-md"
            : "bg-gradient-to-b from-surface/80 via-surface/40 to-transparent"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-gutter-lg px-page-margin lg:px-page-margin-lg">
          {/* Wordmark */}
          <Link
            href="#inicio"
            className="flex shrink-0 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label="Constructer - Inicio"
          >
            <span className="font-title text-title-md tracking-widest uppercase text-on-surface">
              Constructer
            </span>
            <span className="font-label text-label-sm uppercase text-primary">
              Construcción & Diseño
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-gutter-xl lg:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "font-body text-body-md transition-colors duration-[200ms]",
                  item.id === "inicio"
                    ? "text-on-surface"
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-gutter-md">
            <Link
              href="#contacto"
              className="hidden sm:inline-flex"
            >
              <Button variant="primary" size="md">
                <span className="font-label text-label-lg">Solicitar consulta</span>
              </Button>
            </Link>

            <button
              id="mobile-menu-open"
              type="button"
              aria-label="Abrir menú de navegación"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-drawer"
              className="inline-flex size-12 items-center justify-center rounded-[2px] border border-outline text-on-surface transition-colors duration-[200ms] hover:border-primary hover:text-primary lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {isMobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-drawer"
        hidden={!isMobileMenuOpen}
        className={cn(
          "fixed inset-0 z-50 flex flex-col justify-between bg-surface p-page-margin transition-opacity duration-300",
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-lg">
          <div className="flex flex-col">
            <span className="font-title text-title-md tracking-widest uppercase text-on-surface">
              Constructer
            </span>
            <span className="font-label text-label-sm uppercase text-primary">
              Construcción & Diseño
            </span>
          </div>
          <button
            id="mobile-menu-close"
            type="button"
            aria-label="Cerrar menú de navegación"
            className="inline-flex size-12 items-center justify-center rounded-[2px] border border-outline text-on-surface hover:border-primary hover:text-primary"
            onClick={closeMobileMenu}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="flex flex-col gap-gutter-lg py-gutter-xl">
          {mobileNavigationItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary"
              onClick={closeMobileMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-outline-variant pt-gutter-lg">
          <Link
            href="#contacto"
            className="mobile-nav-link w-full inline-flex items-center justify-center"
            onClick={closeMobileMenu}
          >
            <Button variant="primary" size="lg" className="w-full">
              <span className="font-label text-label-lg">Solicitar consulta</span>
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}