import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope, Great_Vibes } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const accent = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-accent",
  display: "swap",
});

const siteUrl = process.env.AUTH_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Consultores Manabí | Inteligencia estratégica y sistemas administrativos",
    template: "%s | Consultores Manabí",
  },
  description:
    "Firma de consultoría en inteligencia estratégica, analítica avanzada, Power BI y plataformas administrativas modernas para organizaciones en Manabí y Ecuador.",
  keywords: [
    "consultores",
    "Manabí",
    "Power BI",
    "inteligencia estratégica",
    "Next.js",
    "analítica",
    "administración",
  ],
  authors: [{ name: "Consultores Manabí" }],
  creator: "Consultores Manabí",
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: siteUrl,
    siteName: "Consultores Manabí",
    title: "Consultores Manabí",
    description:
      "Diseñamos plataformas estratégicas, tableros de control y metodologías de alto impacto.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultores Manabí",
    description: "Inteligencia estratégica y sistemas administrativos modernos.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f5f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f0d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${accent.variable} h-full`}>
      <body className="min-h-full antialiased">
        <Providers>
          <div className="relative flex min-h-full flex-col mesh-bg">
            <div className="pointer-events-none fixed inset-0 pattern-grid opacity-70" aria-hidden />
            <SiteHeader />
            <main className="relative z-10 flex-1">{children}</main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
