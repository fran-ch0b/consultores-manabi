"use client";

import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 110, damping: 20, mass: 0.35 });
  const inView = useInView(ref, { once: true, margin: "-20%" });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (!ref.current) return;
      ref.current.textContent = `${Math.round(v)}${suffix}`;
    });
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { label: "Proyectos gobernados", value: 48, suffix: "+" },
  { label: "Indicadores modelados", value: 320, suffix: "+" },
  { label: "Horas ahorradas / mes (prom.)", value: 1200, suffix: "" },
  { label: "Satisfacción medida", value: 96, suffix: "%" },
];

export function StatsSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Evidencia</p>
              <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Indicadores que respaldan el relato.</h2>
            </div>
            <p className="max-w-md text-sm text-muted">
              Métricas representativas de intervenciones recientes. Los valores se animan al entrar en viewport para
              reforzar la lectura dinámica del desempeño.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-foreground/10 bg-background/60 p-5"
              >
                <p className="font-display text-3xl font-semibold text-brand">
                  <AnimatedNumber value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs text-muted">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
