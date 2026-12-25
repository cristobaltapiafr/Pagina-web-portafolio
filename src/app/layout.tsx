// ─────────────────────────────────────────────
//  app/layout.tsx  —  layout raíz + metadatos
// ─────────────────────────────────────────────

import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";

const display = localFont({ src: "../fonts/playfair-display-latin-wght-normal.woff2", variable: "--playfair", weight: "400 900" });
const body    = localFont({ src: "../fonts/outfit-latin-wght-normal.woff2",           variable: "--outfit",   weight: "100 900" });

const title       = "Cristóbal Tapia Rojas — Portafolio";
const description = "Portafolio de Cristóbal Tapia Rojas, desarrollador full stack en Santiago, Chile.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.xn--desarrollador-web-cristbaltapia-29c.com"),
  title,
  description,
  openGraph: { title, description, locale: "es_CL", type: "website", images: ["/cristobal.webp"] },
};

// Aplica el tema guardado antes de pintar la página.
const savedTheme = `try{if(localStorage.getItem("portfolio-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" data-theme="light" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
        {children}
      </body>
    </html>
  );
}
