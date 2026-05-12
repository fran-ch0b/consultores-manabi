"use client";

import { motion } from "framer-motion";

const embedUrl = process.env.NEXT_PUBLIC_POWERBI_EMBED_URL;

export function PowerBISection() {
  return (
    <section id="powerbi" className="scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Power BI</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Tableros ejecutivos con gobierno real.</h2>
          <p className="mt-4 text-muted">
            Publicamos workspaces segmentados, seguridad dinámica y narrativas accionables. Inserta tu informe oficial
            configurando <code className="rounded bg-foreground/5 px-1">NEXT_PUBLIC_POWERBI_EMBED_URL</code>.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel overflow-hidden rounded-[2rem]"
        >
          {embedUrl ? (
            <iframe
              title="Power BI"
              src={embedUrl}
              className="aspect-video w-full border-0"
              loading="lazy"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            />
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand/10 via-background to-foreground/5 p-8 text-center">
              <p className="font-display text-lg font-semibold">Espacio reservado para tu informe Power BI</p>
              <p className="max-w-md text-sm text-muted">
                Cuando definas la URL pública o embebida, el tablero aparecerá aquí con marco premium y sombras
                suaves.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
