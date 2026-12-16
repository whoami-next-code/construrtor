import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "villa-horizonte",
    category: "Residencial",
    title: "Villa Horizonte",
    location: "Ibiza, España",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    imageAlt: "Villa Horizonte, residencia contemporánea en acantilado mediterráneo con piscina infinita",
    aspectRatio: "aspect-[4/3]",
    gridCol: { md: "col-span-7", lg: "col-span-7" },
  },
  {
    id: "salon-ambar",
    category: "Interiores",
    title: "Salón Ámbar",
    location: "Madrid, España",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    imageAlt: "Salón Ámbar, interiorismo residencial con panelado en roble ahumado y mesa de travertino",
    aspectRatio: "aspect-[3/4]",
    gridCol: { md: "col-span-5", lg: "col-span-5" },
    offset: { md: "mt-64", lg: "mt-64" },
  },
  {
    id: "galeria-monolito",
    category: "Comercial",
    title: "Galería Monolito",
    location: "Barcelona, España",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    imageAlt: "Galería Monolito, espacio comercial minimalista en piedra natural e iluminación lineal",
    aspectRatio: "aspect-[4/3]",
    gridCol: { md: "col-span-5", lg: "col-span-5" },
  },
  {
    id: "atrio-corporativo",
    category: "Corporativo",
    title: "Atrio Corporativo",
    location: "Ciudad de México",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    imageAlt: "Atrio Corporativo, lounge ejecutivo con muros acanalados de nogal y bronce cepillado",
    aspectRatio: "aspect-[4/3]",
    gridCol: { md: "col-span-7", lg: "col-span-7" },
  },
];

export const featuredProject = {
  id: "casa-del-silencio",
  title: "Casa del Silencio",
  subtitle: "Residencia privada en bosque de pinos — Hormigón, cedro y piedra",
  image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
  imageAlt: "Vista panorámica de Casa del Silencio, residencia moderna de hormigón y cedro en bosque de pinos",
  specs: [
    { label: "Ubicación", value: "Valle de Bravo, México" },
    { label: "Superficie", value: "850 m²" },
    { label: "Año", value: "2023" },
    { label: "Tipología", value: "Residencial unifamiliar" },
    { label: "Materiales", value: "Hormigón visto, cedro, piedra volcánica" },
    { label: "Fotografía", value: "Constructer" },
  ],
  description:
    "Casa del Silencio surge de la necesidad de crear un refugio que dialogue con el bosque circundante. La materialidad honesta —hormigón, madera y piedra— se pliega para enmarcar vistas, filtrar luz y generar una secuencia espacial que transita de lo público a lo íntimo sin jerarquías evidentes. La cubierta verde y los voladizos profundos regulan la ganancia solar pasiva, mientras que los patios internos llevan la vegetación al corazón de la vivienda.",
};