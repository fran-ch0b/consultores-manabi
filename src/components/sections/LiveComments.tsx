"use client";

import { createSupabaseBrowser } from "@/lib/supabase/browser";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type Comment = { id: string; display_name: string; content: string; created_at: string };

export function LiveComments() {
  const [items, setItems] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const supabase = useMemo(() => createSupabaseBrowser(), []);

  async function load() {
    const res = await fetch("/api/comments");
    const data = await res.json();
    setItems((data.comments as Comment[]) ?? []);
  }

  useEffect(() => {
    void load();
    if (!supabase) {
      const id = setInterval(() => void load(), 5000);
      return () => clearInterval(id);
    }
    const channel = supabase
      .channel("comments-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "comments" },
        (payload) => {
          const row = payload.new as Comment;
          setItems((prev) => [row, ...prev].slice(0, 80));
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase]);

  async function send() {
    setError(null);
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ displayName: name, content }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "No se pudo publicar");
      return;
    }
    setName("");
    setContent("");
    if (!supabase) void load();
  }

  return (
    <section id="comentarios" className="scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Tiempo real</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Caja de comentarios viva.</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Los mensajes se propagan por WebSocket cuando Supabase está configurado; de lo contrario, la lista se
            actualiza periódicamente.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="glass-panel space-y-4 rounded-[2rem] p-6 lg:col-span-1">
            <p className="text-sm font-semibold">Publicar</p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Escribe un comentario breve"
              rows={4}
              className="w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
            />
            <button
              type="button"
              onClick={() => void send()}
              className="w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-soft"
            >
              Enviar
            </button>
            {error && <p className="text-xs text-red-500">{error}</p>}
          </div>
          <div className="glass-panel max-h-[480px] space-y-3 overflow-y-auto rounded-[2rem] p-6 lg:col-span-2">
            {items.length === 0 && <p className="text-sm text-muted">Aún no hay comentarios.</p>}
            {items.map((c) => (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-foreground/5 bg-background/60 p-4"
              >
                <p className="text-xs uppercase tracking-wide text-brand">{c.display_name}</p>
                <p className="mt-1 text-sm text-foreground">{c.content}</p>
                <p className="mt-2 text-[11px] text-muted">{new Date(c.created_at).toLocaleString("es-EC")}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
