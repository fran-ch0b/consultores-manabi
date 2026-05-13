"use client";

import Link from "next/link";

const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "593999215198";

export function WhatsAppFloat() {
  const href = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hola Consultores Manabí, quisiera conversar sobre una iniciativa estratégica.",
  )}`;
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-600/40 transition hover:scale-[1.02] hover:bg-emerald-400"
    >
      <span aria-hidden>💬</span>
      WhatsApp
    </Link>
  );
}
