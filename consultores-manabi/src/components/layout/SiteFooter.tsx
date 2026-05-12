import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-foreground/10 bg-background/80 py-12 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-brand">Consultores Manabí</p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Plataformas estratégicas, analítica avanzada y acompañamiento ejecutivo con estándar internacional.
          </p>
        </div>
        <div className="text-sm text-muted">
          <p className="font-medium text-foreground">Explora</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link className="hover:text-brand" href="/#quienes-somos">
                Quiénes somos
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" href="/#servicios">
                Servicios
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" href="/#metodologia">
                Metodología
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" href="/login">
                Acceso clientes
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm text-muted">
          <p className="font-medium text-foreground">Cumplimiento</p>
          <p className="mt-3">Protegemos la confidencialidad de la información bajo acuerdos de confidencialidad y mejores prácticas de seguridad.</p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-foreground/10 px-4 pt-6 text-xs text-muted sm:px-6">
        © {year} Consultores Manabí. Todos los derechos reservados.
      </div>
    </footer>
  );
}
