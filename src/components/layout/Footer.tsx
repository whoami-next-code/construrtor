"use client";

import { startTransition, useEffect, useState } from "react";
import Link from "next/link";

const footerSections = [
  {
    title: "Estudio",
    links: [
      { label: "Nosotros", href: "#nosotros" },
      { label: "Servicios", href: "#servicios" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Proceso", href: "#proceso" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "Solicitar consulta", href: "#contacto" },
      { label: "hola@constructer.com", href: "mailto:hola@constructer.com" },
      { label: "+34 900 000 000", href: "tel:+34900000000" },
      { label: "Madrid, España", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Aviso legal", href: "#" },
      { label: "Política de privacidad", href: "#" },
      { label: "Política de cookies", href: "#" },
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: "camera_alt" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "business" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "push_pin" },
  { label: "Behance", href: "https://behance.net", icon: "palette" },
];

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  return (
    <footer id="contacto" className="bg-surface-elevated border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-page-margin-lg py-section-sm lg:py-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-lg lg:gap-gutter-2xl">
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
            <div className="flex flex-col">
              <span className="font-title text-title-md tracking-widest uppercase text-on-surface">
                Constructer
              </span>
              <span className="font-label text-label-sm uppercase text-primary">
                Construcción & Diseño
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
              Arquitectura e interiores diseñados para trascender. Excelencia artesanal en cada detalle.
            </p>

            <div className="flex items-center gap-gutter-md pt-gutter-lg border-t border-outline-variant">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                Síguenos
              </span>
              <div className="flex items-center gap-gutter-sm">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline text-on-surface-variant transition-colors duration-[200ms] hover:border-primary hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-gutter-md">
              <h4 className="font-label text-label-sm uppercase text-primary">
                {section.title}
              </h4>
              <nav aria-label={section.title}>
                <ul className="flex flex-col gap-gutter-sm">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors duration-[200ms]"
                        target={link.href.startsWith("http") || link.href.startsWith("mailto") || link.href.startsWith("tel") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ))}

          {/* Newsletter Column */}
          <div className="lg:col-span-1 flex flex-col gap-gutter-md">
            <h4 className="font-label text-label-sm uppercase text-primary">
              Newsletter
            </h4>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Recibe inspiración arquitectónica y nuestros últimos proyectos.
            </p>
            <form className="flex flex-col gap-gutter-sm pt-gutter-lg" action="#" method="POST">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="w-full bg-surface-container border border-outline-variant rounded-[2px] px-gutter-md py-gutter-sm text-on-surface placeholder-on-surface-variant/50 focus:border-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  aria-label="Email para newsletter"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-gutter-sm top-1/2 -translate-y-1/2 text-primary hover:text-secondary transition-colors"
                  aria-label="Suscribirse"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant/50">
                Sin spam. Solo arquitectura.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-gutter-2xl pt-gutter-xl border-t border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-md text-on-surface-variant">
            © {year ?? "…"} Constructer. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-gutter-lg">
            <Link
              href="#inicio"
              className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors duration-[200ms]"
            >
              Inicio
            </Link>
            <Link
              href="#contacto"
              className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors duration-[200ms]"
            >
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}