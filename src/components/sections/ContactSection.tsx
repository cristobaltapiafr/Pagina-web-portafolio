// ─────────────────────────────────────────────
//  ContactSection — datos de contacto y
//  formulario conectado a la API route.
// ─────────────────────────────────────────────

"use client";

import { useState, type FormEvent } from "react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/data";
import CopyEmail from "@/components/ui/CopyEmail";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./ContactSection.module.css";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL = PERSONAL_INFO.find((i) => i.label === "Correo")!.value;

export default function ContactSection() {
  const [status, setStatus]     = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error || "No se pudo enviar el mensaje. Intenta de nuevo.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setErrorMsg("No hay conexión. Revisa tu internet e intenta de nuevo.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" data-theme="dark" className={`section ${styles.contact}`}>
      <SectionTitle text="Ponte en" accent="contacto" />

      <div className={styles.grid}>
        <div className={styles.info}>
          <p className={styles.lead}>Cuéntame qué tienes en mente y te respondo a tu correo.</p>
          <a className={styles.email} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <CopyEmail email={EMAIL} />
          <div className={styles.social}>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Nombre
            <input name="nombre" type="text" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            Correo
            <input name="correo" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows={6} maxLength={2000} required />
          </label>
          <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
            {status === "loading" ? "Enviando mensaje" : "Enviar mensaje"}
          </button>
          <p role="status" className={status === "error" ? styles.error : styles.success}>
            {status === "success" && "Mensaje enviado. Te responderé a tu correo."}
            {status === "error" && errorMsg}
          </p>
        </form>
      </div>
    </section>
  );
}
