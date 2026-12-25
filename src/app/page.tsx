import Sidebar          from "@/components/layout/Sidebar";
import HeroSection      from "@/components/sections/HeroSection";
import AboutSection     from "@/components/sections/AboutSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ContactSection   from "@/components/sections/ContactSection";
import styles           from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ContactSection />
      </main>
    </div>
  );
}
