"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[92vh] overflow-hidden px-4 pb-24 pt-10 sm:px-6">
      <motion.div style={{ y }} className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
      <motion.div style={{ y }} className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-foreground/10 blur-3xl dark:bg-white/5" />

      <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
        <motion.div style={{ opacity }} className="flex-1 space-y-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Inteligencia estratégica
          </p>
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Arquitectura de decisiones para organizaciones que compiten en tiempo real.
            </h1>
            <p className="max-w-xl text-lg text-muted">
              Unimos datos, procesos y liderazgo en tableros ejecutivos, automatización administrativa y metodologías
              probadas en contexto ecuatoriano.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-soft"
            >
              Agendar conversación
            </Link>
            <Link
              href="#powerbi"
              className="glass-panel inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-foreground transition hover:border-brand/40"
            >
              Ver capacidades analíticas
            </Link>
          </div>
          <dl className="grid max-w-lg grid-cols-1 gap-4 text-sm text-muted sm:grid-cols-3">
            <div className="glass-panel rounded-2xl p-4">
              <dt className="text-xs uppercase tracking-wide text-foreground/70">Cobertura</dt>
              <dd className="mt-1 font-semibold text-foreground">Manabí & Ecuador</dd>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <dt className="text-xs uppercase tracking-wide text-foreground/70">Enfoque</dt>
              <dd className="mt-1 font-semibold text-foreground">Gobierno de datos</dd>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <dt className="text-xs uppercase tracking-wide text-foreground/70">Stack</dt>
              <dd className="mt-1 font-semibold text-foreground">Cloud & Power BI</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-1 justify-center lg:justify-end"
        >
          <div className="glass-panel relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] p-6 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-brand/15 via-transparent to-foreground/10" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="relative h-12 w-12 overflow-hidden rounded-2xl border border-brand/30 bg-white/90 dark:bg-white/10">
                    <Image src="/logo.png" alt="" fill className="object-contain p-1.5" sizes="48px" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">Panel vivo</p>
                    <p className="font-display text-sm font-semibold">Estrategia 360°</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                  Live
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    className="h-full rounded-full bg-brand"
                    initial={{ width: "12%" }}
                    animate={{ width: ["12%", "86%", "64%", "92%"] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <p className="text-sm text-muted">
                  Conectamos fuentes heterogéneas, gobernamos indicadores y entregamos narrativas claras para directorios
                  y equipos operativos.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs text-muted">
                <div className="rounded-xl bg-background/60 py-3">
                  <p className="text-[10px] uppercase tracking-wide">Señales</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">Unificadas</p>
                </div>
                <div className="rounded-xl bg-background/60 py-3">
                  <p className="text-[10px] uppercase tracking-wide">Riesgos</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">Tempranos</p>
                </div>
                <div className="rounded-xl bg-background/60 py-3">
                  <p className="text-[10px] uppercase tracking-wide">Acción</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">Ágil</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
