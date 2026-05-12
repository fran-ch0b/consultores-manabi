"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="quienes-somos" className="scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Quiénes somos</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Una firma pensada para la complejidad regional.</h2>
          <p className="mt-4 text-muted">
            Consultores Manabí nace de la necesidad de traducir la estrategia corporativa en sistemas administrativos
            modernos, con trazabilidad, control interno y cultura analítica sostenible.
          </p>
          <p className="mt-4 text-muted">
            Integramos equipos multidisciplinarios que hablan el idioma de los datos y el de las personas que los usan
            cada día.
          </p>
        </motion.div>
        <motion.ul
          className="grid gap-4 sm:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {[
            { t: "Visión sistémica", d: "Modelamos el negocio como una red de decisiones, no como silos aislados." },
            { t: "Ejecución pragmática", d: "Entregamos incrementos medibles, con foco en adopción y gobierno." },
            { t: "Cercanía territorial", d: "Contexto Manabí y costa ecuatoriana en cada intervención." },
            { t: "Excelencia digital", d: "Interfaces premium, accesibles y preparadas para escalar." },
          ].map((item) => (
            <motion.li
              key={item.t}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              className="glass-panel rounded-2xl p-5"
            >
              <p className="font-display text-sm font-semibold text-brand">{item.t}</p>
              <p className="mt-2 text-sm text-muted">{item.d}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
