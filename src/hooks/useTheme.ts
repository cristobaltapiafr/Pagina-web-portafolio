// ─────────────────────────────────────────────
//  useTheme — alterna entre tema claro y oscuro.
//  El claro es el tema por defecto. La elección
//  se guarda en localStorage; layout.tsx la aplica
//  antes de pintar para que no haya parpadeo.
//  El tema nuevo se abre en círculo desde el botón.
// ─────────────────────────────────────────────

"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export type Theme = "dark" | "light";

// El tema vive en <html data-theme>; React solo lo lee.
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function useTheme(): [Theme, (e: MouseEvent<HTMLElement>) => void] {
  const theme = useSyncExternalStore(subscribe, current, () => "light" as Theme);

  const toggle = (e: MouseEvent<HTMLElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      flushSync(() => listeners.forEach((fn) => fn()));
    };
    try { localStorage.setItem("portfolio-theme", next); } catch { /* sin almacenamiento */ }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return apply();

    const { left, top, height } = e.currentTarget.getBoundingClientRect();
    const [x, y] = [left + 10, top + height / 2];
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.45, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => { /* transición interrumpida: el tema ya cambió */ });
  };

  return [theme, toggle];
}
