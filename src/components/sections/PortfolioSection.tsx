// ─────────────────────────────────────────────
//  PortfolioSection — los proyectos se apilan uno
//  sobre otro al bajar. Con "url", toda la tarjeta
//  abre el sitio; con "highlights", muestra esas
//  palabras en vez de una captura.
// ─────────────────────────────────────────────

import type { CSSProperties } from "react";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./PortfolioSection.module.css";
import { PROJECTS } from "@/lib/data";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="section section-darker">
      <SectionTitle text="Mi" accent="portafolio" />

      <div className={styles.stack}>
        {PROJECTS.map((project, i) => (
          <div key={project.title} className={styles.slot} style={{ "--i": i } as CSSProperties}>
            <article className={styles.card}>
              <div className={styles.visual}>
                {project.image && (
                  <div className={styles.shot}>
                    <Image src={project.image} alt="" fill sizes="(max-width: 1000px) 92vw, 50vw" />
                  </div>
                )}
                {project.highlights && (
                  <ul>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                )}
              </div>

              <div className={styles.body}>
                <h3>{project.title}</h3>
                <p className={styles.desc}>{project.desc}</p>
                <div className={styles.tags}>
                  {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
                {project.partner?.href && (
                  <a className={styles.partner} href={project.partner.href} target="_blank" rel="noopener noreferrer">
                    LinkedIn de {project.partner.name}<span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                )}
                {project.url && (
                  <a className={styles.link} href={project.url} target="_blank" rel="noopener noreferrer">
                    Ver sitio<span className="sr-only"> de {project.title} (se abre en otra pestaña)</span>
                  </a>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
