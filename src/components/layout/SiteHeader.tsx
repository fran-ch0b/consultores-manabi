"use client";

import Link from "next/link";
import { NeuralBrandMark } from "@/components/brand/NeuralBrandMark";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#metodologia", label: "Metodología" },
  { href: "/#powerbi", label: "Power BI" },
  { href: "/#contacto", label: "Contacto" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/5 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-brand/20 bg-white/80 shadow-sm dark:bg-white/10">
            <NeuralBrandMark className="h-9 w-9" title="Consultores Manabí" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xs font-semibold tracking-[0.18em] text-foreground/80">CONSULTORES</span>
            <span className="font-accent text-2xl text-brand">Manabí</span>
          </span>
        </Link>

        <nav className="flex max-w-[55vw] items-center gap-1 overflow-x-auto md:max-w-none">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm text-muted transition hover:bg-brand/10 hover:text-brand",
                !isHome && "opacity-90",
              )}
            >
              {l.label}
            </Link>
          ))}
          {session?.user?.role === "admin" && (
            <Link
              href="/admin"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-brand transition hover:bg-brand/10"
            >
              Admin
            </Link>
          )}
          {session?.user?.role === "provisional" && (
            <Link href="/portal" className="rounded-full px-3 py-1.5 text-sm font-medium text-brand transition hover:bg-brand/10">
              Portal
            </Link>
          )}
          {session && (
            <button
              type="button"
              onClick={() => void signOut({ callbackUrl: "/" })}
              className="rounded-full px-3 py-1.5 text-sm text-muted transition hover:text-brand"
            >
              Salir
            </button>
          )}
          {!session && (
            <Link
              href="/login"
              className="rounded-full border border-foreground/10 bg-transparent px-2.5 py-1 text-xs font-medium text-muted transition hover:border-foreground/20 hover:text-foreground"
            >
              Acceso
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
