"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#061325]/92 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#10b981] text-sm font-black text-[#04101d]">
            📶
          </span>
          <span>
            MiRedEnCasa<span className="text-[#38bdf8]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-200 lg:flex">
          <Link href="/planificador/" className="text-[#38bdf8] font-bold hover:text-white">
            Planificador WiFi
          </Link>
          <Link href="/guias/routers-wifi/" className="hover:text-white">
            Routers
          </Link>
          <Link href="/guias/sistemas-mesh/" className="hover:text-white">
            Mesh
          </Link>
          <Link href="/guias/repetidores-plc/" className="hover:text-white">
            Repetidores & PLC
          </Link>
          <Link href="/guias/cables-herramientas-red/" className="hover:text-white">
            Cables RJ45
          </Link>
          <Link href="/guias/" className="hover:text-white">
            Todas las Guías
          </Link>
          <Link href="/buscador/" className="hover:text-white">
            Buscar
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 font-display text-xs font-bold text-sky-200 hover:bg-sky-500/25 sm:inline-flex"
          >
            Chat Técnico IA
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex items-center rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-200 lg:hidden"
            aria-label="Abrir menú de navegación"
          >
            {menuOpen ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b1b32] px-5 py-4 lg:hidden">
          <p className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
            Navegación · {SITE_DOMAIN}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 text-sm">
            <Link
              href="/planificador/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-sky-500/15 px-3 py-2 font-bold text-sky-300"
            >
              🧭 Planificador Interactivo por m²
            </Link>
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-slate-100 hover:bg-white/5"
            >
              📚 Catálogo Completo de Guías
            </Link>
            <Link
              href="/buscador/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-slate-100 hover:bg-white/5"
            >
              🔍 Buscador de Artículos
            </Link>
            <div className="my-1 border-t border-white/10 pt-2">
              <p className="px-3 font-mono text-[10px] uppercase text-slate-400">Categorías</p>
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {CLUSTERS.map((c) => (
                  <Link
                    key={c.id}
                    href={`/guias/${c.id}/`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/5"
                  >
                    {c.icon} {c.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
