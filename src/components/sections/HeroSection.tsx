// ─────────────────────────────────────────────
//  HeroSection — pantalla completa de bienvenida
//  con foto de fondo, typewriter y botones.
// ─────────────────────────────────────────────

"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useTypewriter } from "@/hooks/useTypewriter";
import { SITE_OWNER, HERO_IMAGE } from "@/lib/data";
import styles from "./HeroSection.module.css";

// Pide a Unsplash la foto del tamaño justo para cada pantalla.
const unsplash = ({ src, width }: ImageLoaderProps) => `${src}?auto=format&q=80&w=${width}`;

export default function HeroSection() {
  const displayed = useTypewriter(SITE_OWNER.roles);

  return (
    <section id="home" className={styles.hero}>
      {/* La foto es 3:2 y cubre el alto: su ancho real depende de la altura */}
      <div className={styles.photo}>
        <Image loader={unsplash} src={HERO_IMAGE} alt="" fill preload
          sizes="(max-width: 900px) max(100vw, 90vh), max(100vw, 150vh)" />
      </div>

      <div className={styles.heroContent}>
        <h1 className={styles.heroName}>
          <span className={styles.line}><span>{SITE_OWNER.firstName}</span></span>{" "}
          <span className={`${styles.line} ${styles.surname}`}><span>{SITE_OWNER.lastName}</span></span>
        </h1>

        <div className={styles.after}>
          <p className={styles.heroRole}>
            <span className="sr-only">Soy {SITE_OWNER.roles.join(", ")}</span>
            <span aria-hidden="true">Soy <strong>{displayed}</strong><i className={styles.cursor} /></span>
          </p>

          <div className={styles.heroCta}>
            <a href="#portfolio" className="btn btn-primary">Ver portafolio</a>
            <a href="#contact" className="btn btn-outline">Escríbeme</a>
          </div>
        </div>
      </div>
    </section>
  );
}
