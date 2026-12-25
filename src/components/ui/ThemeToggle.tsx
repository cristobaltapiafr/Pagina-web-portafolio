// ─────────────────────────────────────────────
//  ThemeToggle — alterna entre modo oscuro/claro
// ─────────────────────────────────────────────

"use client";

import { useTheme } from "@/hooks/useTheme";
import Icon from "./Icon";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const isDark = theme === "dark";

  return (
    <button type="button" className={styles.btn} onClick={toggle}>
      <Icon name={isDark ? "sun" : "moon"} />
      {isDark ? "Modo claro" : "Modo oscuro"}
    </button>
  );
}
