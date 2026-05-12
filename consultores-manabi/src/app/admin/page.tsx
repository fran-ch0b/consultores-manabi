"use client";

import { useEffect, useState, type FormEvent } from "react";

type Profile = {
  id: string;
  email: string;
  role: string;
  provisional_expires_at: string | null;
  created_at: string;
};

export default function AdminPage() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/users");
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "No se pudo cargar");
      return;
    }
    setUsers(data.users as Profile[]);
    setError(null);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function createUser(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error ?? "Error al crear");
      return;
    }
    e.currentTarget.reset();
    setError(null);
    await refresh();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Administración</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Panel de control</h1>
        <p className="mt-2 text-sm text-muted">Crea usuarios provisionales con caducidad de 7 días y monitorea el estado del ecosistema.</p>
      </div>

      <section className="glass-panel rounded-[2rem] p-8">
        <h2 className="font-display text-lg font-semibold">Nuevo usuario provisional</h2>
        <p className="mt-1 text-xs text-muted">La cuenta deja de funcionar automáticamente al cumplirse la fecha indicada.</p>
        <form onSubmit={createUser} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm sm:col-span-1">
            <span className="text-muted">Correo</span>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
            />
          </label>
          <label className="text-sm sm:col-span-1">
            <span className="text-muted">Contraseña temporal</span>
            <input
              name="password"
              type="password"
              minLength={8}
              required
              className="mt-1 w-full rounded-xl border border-foreground/10 bg-background/80 px-3 py-2 text-sm outline-none ring-brand/30 focus:ring-2"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="sm:col-span-2 inline-flex items-center justify-center rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-60"
          >
            {busy ? "Creando…" : "Crear provisional"}
          </button>
        </form>
        {error && <p className="mt-3 text-xs text-red-500">{error}</p>}
      </section>

      <section className="glass-panel overflow-hidden rounded-[2rem]">
        <div className="border-b border-foreground/10 px-6 py-4">
          <h2 className="font-display text-lg font-semibold">Usuarios</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-background/60 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-6 py-3">Correo</th>
                <th className="px-6 py-3">Rol</th>
                <th className="px-6 py-3">Expira</th>
                <th className="px-6 py-3">Creado</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-foreground/5">
                  <td className="px-6 py-3 font-medium">{u.email}</td>
                  <td className="px-6 py-3 text-muted">{u.role}</td>
                  <td className="px-6 py-3 text-muted">
                    {u.provisional_expires_at ? new Date(u.provisional_expires_at).toLocaleString("es-EC") : "—"}
                  </td>
                  <td className="px-6 py-3 text-muted">{new Date(u.created_at).toLocaleDateString("es-EC")}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td className="px-6 py-6 text-muted" colSpan={4}>
                    Sin registros o Supabase pendiente de configuración.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
