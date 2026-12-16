import type { Metadata, Viewport } from "next";
import { Playfair, Poppins, Spline_Sans_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const playfair = Playfair({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Constructer — Arquitectura Contemporánea & Diseño de Interiores",
  description: "Estudio de arquitectura e interiorismo de lujo. Residencias, espacios comerciales y corporativos con excelencia artesanal.",
  keywords: ["arquitectura", "diseño interiores", "lujo", "residencial", "comercial", "interiorismo"],
  authors: [{ name: "Constructer" }],
  creator: "Constructer",
  publisher: "Constructer",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://constructer.com"),
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://constructer.com",
    siteName: "Constructer",
    title: "Constructer — Arquitectura Contemporánea & Diseño de Interiores",
    description: "Estudio de arquitectura e interiorismo de lujo. Residencias, espacios comerciales y corporativos con excelencia artesanal.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Constructer - Arquitectura Contemporánea & Diseño de Interiores",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Constructer — Arquitectura Contemporánea & Diseño de Interiores",
    description: "Estudio de arquitectura e interiorismo de lujo.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#151515",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${poppins.variable} ${splineMono.variable} scroll-smooth`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="relative flex min-h-full flex-col overflow-x-hidden bg-surface font-body text-on-surface antialiased selection:bg-primary selection:text-on-primary">
        <div className="film-grain" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}