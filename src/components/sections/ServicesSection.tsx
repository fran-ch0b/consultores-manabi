"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Dirección estratégica",
    body: "Diseño de rutas de crecimiento, modelos de negocio y tableros de alineación ejecutiva.",
  },
  {
    title: "Analítica & Power BI",
    body: "Arquitectura de datos, modelos semánticos, seguridad a nivel de fila y publicación gobernada.",
  },
  {
    title: "Sistemas administrativos",
    body: "Portales internos, flujos de aprobación, integraciones y experiencias web de alto estándar.",
  },
  {
    title: "Transformación operativa",
    body: "Optimización de procesos, KPIs operativos y adopción guiada con métricas de impacto.",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Servicios</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Capacidades modulares, entrega integral.</h2>
          <p className="mt-4 text-muted">
            Combinamos consultoría clásica con ingeniería moderna para que cada iniciativa tenga dueño, roadmap y
            evidencia en producción.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group glass-panel relative overflow-hidden rounded-3xl p-8 transition hover:border-brand/40"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/10 blur-2xl transition group-hover:bg-brand/20" />
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-muted">{s.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
