"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/";
  const expired = params.get("expired");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const res = await signIn("credentials", { email, password, redirect: false, callbackUrl });
    setLoading(false);
    if (res?.error) {
      setError("Credenciales inválidas o acceso provisional expirado.");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-8 px-4 py-16 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Acceso</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Ingreso seguro</h1>
        <p className="mt-2 text-sm text-muted">Usuarios administrativos y provisionales con caducidad automática a 7 días.</p>
        {expired && (
          <p className="mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-100">
            Tu acceso provisional expiró. Solicita una nueva invitación.
          </p>
        )}
      </div>
      <form onSubmit={onSubmit} className="glass-panel space-y-4 rounded-[2rem] p-8">
        <label className="text-sm">
          <span className="text-muted">Correo</span>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted">Contraseña</span>
          <input
            name="password"
            type="password"
            required
            className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
          />
        </label>
        {error && <p className="text-xs text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-60"
        >
          {loading ? "Validando…" : "Entrar"}
        </button>
      </form>
      <p className="text-center text-xs text-muted">
        <Link href="/" className="text-brand hover:underline">
          Volver al sitio
        </Link>
      </p>
    </div>
  );
}
