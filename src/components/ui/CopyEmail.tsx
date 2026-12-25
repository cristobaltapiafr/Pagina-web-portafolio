"use client";

import { useState } from "react";
import styles from "@/components/sections/ContactSection.module.css";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* sin permiso: el correo sigue visible para copiarlo */ }
  };

  return (
    <button type="button" className={styles.copy} onClick={copy}>
      <span aria-live="polite">{copied ? "Correo copiado" : "Copiar correo"}</span>
    </button>
  );
}
