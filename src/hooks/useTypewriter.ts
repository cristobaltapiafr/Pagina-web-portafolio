// ─────────────────────────────────────────────
//  useTypewriter — escribe y borra cada texto en
//  bucle.
// ─────────────────────────────────────────────

"use client";

import { useState, useEffect } from "react";

type Phase = "typing" | "pause" | "erasing" | "next";

export function useTypewriter(words: string[], typeSpeed = 80, eraseSpeed = 45, pauseMs = 1800) {
  // Parte con el primer texto completo: así se lee aunque no cargue JavaScript.
  const [displayed, setDisplayed] = useState(words[0]);
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase]         = useState<Phase>("pause");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = words[wordIndex];
    const steps: Record<Phase, [() => void, number]> = {
      typing: [() => {
        const text = current.slice(0, displayed.length + 1);
        setDisplayed(text);
        if (text === current) setPhase("pause");
      }, typeSpeed],
      pause: [() => setPhase("erasing"), pauseMs],
      erasing: [() => {
        const text = displayed.slice(0, -1);
        setDisplayed(text);
        if (!text) setPhase("next");
      }, eraseSpeed],
      next: [() => {
        setWordIndex((i) => (i + 1) % words.length);
        setPhase("typing");
      }, 350],
    };

    const [run, delay] = steps[phase];
    const timer = setTimeout(run, delay);
    return () => clearTimeout(timer);
  }, [phase, displayed, wordIndex, words, typeSpeed, eraseSpeed, pauseMs]);

  return displayed;
}
