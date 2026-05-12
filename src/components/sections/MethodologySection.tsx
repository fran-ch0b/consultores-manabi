"use client";

import { motion } from "framer-motion";

const steps = [
  { n: "01", t: "Diagnóstico profundo", d: "Mapeo de decisiones, datos y fricciones reales del negocio." },
  { n: "02", t: "Arquitectura viva", d: "Diseño de modelo de información, roles y capas de servicio." },
  { n: "03", t: "Construcción ágil", d: "Sprints cortos con demos quincenales y control de riesgos." },
  { n: "04", t: "Adopción & gobierno", d: "Playbooks, capacitación y monitoreo de uso con feedback continuo." },
];

export function MethodologySection() {
  return (
    <section id="metodologia" className="scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Metodología</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Un ritmo de red neuronal, no de PowerPoint.</h2>
            <p className="mt-4 text-muted">
              Visualizamos la intervención como una red: nodos de datos, aristas de procesos y pesos de impacto. Cada
              entrega refuerza la malla estratégica de la organización.
            </p>
          </div>
          <div className="glass-panel max-w-md rounded-3xl p-6 text-sm text-muted">
            <p className="font-semibold text-foreground">Patrón de red aplicado</p>
            <p className="mt-2">
              Incorporamos micro-interacciones y patrones de circuito en la interfaz para recordar que la estrategia es
              un sistema vivo, no un documento estático.
            </p>
          </div>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-brand/60 via-brand/20 to-transparent md:block" />
          <div className="space-y-6">
            {steps.map((s, idx) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.06 }}
                className="relative flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-background/60 p-6 backdrop-blur-md md:flex-row md:items-center md:pl-12"
              >
                <span className="font-display text-sm font-semibold text-brand md:absolute md:left-3">{s.n}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted">{s.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
