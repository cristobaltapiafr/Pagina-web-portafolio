// ─────────────────────────────────────────────
//  Sidebar — panel lateral fijo con perfil,
//  navegación, redes y copyright. En pantallas
//  chicas es una barra superior con menú.
// ─────────────────────────────────────────────

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { NAV_ITEMS, SOCIAL_LINKS, SITE_OWNER } from "@/lib/data";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const [active, setActive] = useState(NAV_ITEMS[0].id);
  const [open, setOpen]     = useState(false);

  // Marca en el menú la sección que está a la vista.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <aside className={styles.sidebar}>
      <span className={styles.progress} aria-hidden="true" />
      <div className={styles.profile}>
        <div className={styles.avatarWrap}>
          <Image src={SITE_OWNER.avatarUrl} alt={`Retrato de ${SITE_OWNER.firstName} ${SITE_OWNER.lastName}`}
            fill unoptimized preload />
        </div>
        <div className={styles.nameBadge}>
          {SITE_OWNER.firstName} {SITE_OWNER.lastName}
        </div>
        <button type="button" className={styles.menuBtn} aria-expanded={open} aria-controls="menu"
          onClick={() => setOpen(!open)}>
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      <div id="menu" className={`${styles.menu} ${open ? styles.open : ""}`}>
        <nav className={styles.nav} aria-label="Principal"
          style={{ "--active": NAV_ITEMS.findIndex((item) => item.id === active) } as CSSProperties}>
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}
              className={`${styles.navItem} ${active === item.id ? styles.active : ""}`}
              aria-current={active === item.id ? "true" : undefined}>
              <Icon name={item.icon} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.footer}>
          <ThemeToggle />
          <div className={styles.socialLinks}>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
          <p className={styles.copyright}>{SITE_OWNER.copyright}</p>
        </div>
      </div>
    </aside>
  );
}
