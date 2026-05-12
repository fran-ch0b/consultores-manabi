"use client";

import { useSession } from "next-auth/react";

export default function PortalPage() {
  const { data } = useSession();
  const exp = data?.user?.provisionalExpiresAt;

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Portal cliente</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Bienvenido</h1>
        <p className="mt-2 text-sm text-muted">
          Este espacio está preparado para compartir entregables, tableros y documentación bajo control de acceso
          temporal.
        </p>
      </div>
      <div className="glass-panel rounded-[2rem] p-8">
        <p className="text-sm font-semibold text-foreground">Caducidad de acceso</p>
        <p className="mt-2 text-sm text-muted">
          Tu sesión provisional está vigente hasta{" "}
          <span className="font-semibold text-brand">
            {exp ? new Date(exp).toLocaleString("es-EC") : "fecha no disponible"}
          </span>
          . Pasada esa fecha, el sistema rechazará nuevos inicios de sesión automáticamente.
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-brand/40 bg-brand/5 p-6 text-sm text-muted">
          Aquí puedes integrar enlaces a entregables (SharePoint, Power BI, repositorios) según el alcance acordado con tu
          equipo Consultores Manabí.
        </div>
      </div>
    </div>
  );
}
