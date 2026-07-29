"use client";

import { useState, useEffect } from "react";

import Sidebar          from "@/components/layout/Sidebar";
import HeroSection      from "@/components/sections/HeroSection";
import AboutSection     from "@/components/sections/AboutSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ContactSection   from "@/components/sections/ContactSection";
import ThemeToggle      from "@/components/ui/ThemeToggle";

import { useTheme }     from "@/hooks/useTheme";
import styles           from "./page.module.css";

export default function HomePage() {
  const [activeNav, setActiveNav] = useState("INICIO");
  const [theme, toggleTheme]      = useTheme();
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");

    const sectionToNav: Record<string, string> = {
      home: "INICIO",
      about: "SOBRE MÍ",
      portfolio: "PORTAFOLIO",
      contact: "CONTACTO",
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const label = sectionToNav[entry.target.id];
            if (label) setActiveNav(label);
          }
        });
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
  return (
    <div className={styles.layout}>
      <Sidebar activeNav={activeNav} onNavClick={setActiveNav} />

      {/* Botón de cambio de tema */}
      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      <main className={styles.main}>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ContactSection />
      </main>
    </div>
  );
}
