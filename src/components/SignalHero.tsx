"use client";

import Link from "next/link";
import { openChat } from "@/lib/chat-constants";

export default function SignalHero({ publishedCount }: { publishedCount: number }) {
  return (
    <section className="rf-stage relative py-16 sm:py-22 lg:py-26">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Ingeniería WiFi & Red Doméstica en Español
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.03]">
            Elimina las zonas muertas y exprime tu fibra en{" "}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
              cada rincón de casa
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Calcula al instante si necesitas un router neutro WiFi 6/7, un sistema Mesh, PLC
            Powerline, MoCA coaxial o cableado Cat 6A según los metros cuadrados, plantas, muros y
            dispositivos de tu vivienda.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a href="#planificador" className="btn btn-cyan shine">
              🧭 Abrir Planificador por m²
            </a>
            <Link href="/guias/" className="btn btn-glass">
              Explorar {publishedCount > 0 ? `${publishedCount} guías activas` : "guías técnicas"} →
            </Link>
            <button
              type="button"
              onClick={() => openChat()}
              className="rounded-full border border-white/20 px-4 py-2.5 font-display text-xs font-bold text-slate-200 hover:border-sky-400 hover:text-white"
            >
              Consultar por Chat IA
            </button>
          </div>

          <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
            <div>
              <p className="font-mono text-xl font-extrabold text-[#38bdf8] sm:text-2xl">WiFi 7</p>
              <p className="text-xs text-slate-400">6 GHz · 320 MHz · MLO</p>
            </div>
            <div>
              <p className="font-mono text-xl font-extrabold text-[#10b981] sm:text-2xl">8 Hubs</p>
              <p className="text-xs text-slate-400">Routers, Mesh, PLC y PoE</p>
            </div>
            <div>
              <p className="font-mono text-xl font-extrabold text-[#fbbf24] sm:text-2xl">ES / US</p>
              <p className="text-xs text-slate-400">Modelos reales Amazon</p>
            </div>
          </div>
        </div>

        {/* Visual RF Coverage Diagram Card */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-3xl border border-sky-400/25 bg-[#0b1b32]/85 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  Diagnóstico RF Doméstico
                </p>
                <p className="font-display text-sm font-bold text-white">
                  Atenuación real por material y banda
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-300">
                -52 dBm Óptimo
              </span>
            </div>

            <div className="relative my-5 flex items-center justify-center py-4">
              <svg
                viewBox="0 0 280 180"
                className="h-44 w-full max-w-[290px]"
                role="img"
                aria-label="Diagrama animado de cobertura de señal WiFi en vivienda"
              >
                <defs>
                  <radialGradient id="rfGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="140" cy="90" r="82" fill="url(#rfGlow)" />
                <circle
                  cx="140"
                  cy="90"
                  r="72"
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.22"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="140"
                  cy="90"
                  r="48"
                  fill="none"
                  stroke="#10b981"
                  strokeOpacity="0.4"
                  className="rf-ring"
                />
                <circle
                  cx="140"
                  cy="90"
                  r="26"
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.7"
                />
                {/* Floorplan walls */}
                <rect
                  x="26"
                  y="24"
                  width="228"
                  height="132"
                  rx="10"
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                />
                <line x1="108" y1="24" x2="108" y2="105" stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="2" />
                <line x1="184" y1="74" x2="184" y2="156" stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="2" />
                {/* Router & Mesh Nodes */}
                <circle cx="140" cy="90" r="8" fill="#0ea5e9" />
                <circle cx="66" cy="58" r="5" fill="#10b981" />
                <circle cx="218" cy="118" r="5" fill="#fbbf24" />
                <line
                  x1="140"
                  y1="90"
                  x2="66"
                  y2="58"
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <line
                  x1="140"
                  y1="90"
                  x2="218"
                  y2="118"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-[11px]">
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <p className="text-slate-400">Pladur</p>
                <p className="mt-0.5 font-bold text-emerald-300">-3 a -5 dB</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <p className="text-slate-400">Ladrillo</p>
                <p className="mt-0.5 font-bold text-amber-300">-8 a -12 dB</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <p className="text-slate-400">Hormigón</p>
                <p className="mt-0.5 font-bold text-rose-300">-18 a -25 dB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
