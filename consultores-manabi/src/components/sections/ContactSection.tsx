"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          org: form.get("org"),
          message: form.get("message"),
        }),
      });
      setStatus(res.ok ? "ok" : "error");
      if (res.ok) e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Contacto</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Conversemos sobre tu siguiente salto analítico.</h2>
          <p className="mt-4 text-muted">
            Cuéntanos en qué etapa está tu organización: exploración, diseño o escalamiento. Respondemos con una ruta
            clara y entregables concretos.
          </p>
        </motion.div>
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel space-y-4 rounded-[2rem] p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              <span className="text-muted">Nombre</span>
              <input
                required
                name="name"
                className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
              />
            </label>
            <label className="text-sm">
              <span className="text-muted">Correo</span>
              <input
                required
                type="email"
                name="email"
                className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
              />
            </label>
          </div>
          <label className="text-sm">
            <span className="text-muted">Organización</span>
            <input
              name="org"
              className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
            />
          </label>
          <label className="text-sm">
            <span className="text-muted">Mensaje</span>
            <textarea
              required
              name="message"
              rows={4}
              className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
            />
          </label>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex w-full items-center justify-center rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-60"
          >
            {status === "loading" ? "Enviando…" : "Enviar mensaje"}
          </button>
          {status === "ok" && <p className="text-center text-sm text-emerald-600 dark:text-emerald-300">Gracias, recibimos tu mensaje.</p>}
          {status === "error" && <p className="text-center text-sm text-red-500">No pudimos enviar, intenta nuevamente.</p>}
        </motion.form>
      </div>
    </section>
  );
}
