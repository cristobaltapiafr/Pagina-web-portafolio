// ─────────────────────────────────────────────
//  AboutSection — biografía, datos y habilidades.
//  La presentación se enciende palabra a palabra
//  a medida que se baja.
// ─────────────────────────────────────────────

import type { CSSProperties } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./AboutSection.module.css";
import { SITE_OWNER, PERSONAL_INFO, SKILLS } from "@/lib/data";

export default function AboutSection() {
  const [intro, ...rest] = SITE_OWNER.bio;
  const words = intro.split(" ");

  return (
    <section id="about" className="section section-dark">
      <SectionTitle text="Sobre" accent="mí" />

      <p className={styles.intro}>
        {words.map((word, i) => (
          <span key={i} style={{ "--p": i / words.length } as CSSProperties}>{word} </span>
        ))}
      </p>

      <div className={styles.grid}>
        <div className={styles.bio}>
          {rest.map((para) => <p key={para}>{para}</p>)}
          <dl className={styles.info}>
            {PERSONAL_INFO.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>

        <dl className={styles.skills}>
          {SKILLS.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
