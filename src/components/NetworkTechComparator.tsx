"use client";

import { useState } from "react";

const TECHS = [
  {
    id: "router-wifi7",
    label: "Router Neutro WiFi 6/7",
    speed: "800 – 4.500 Mbps",
    latency: "2 – 5 ms (Excelente)",
    walls: "1 – 2 tabiques",
    install: "5 min (Plug & Play)",
    ideal: "Pisos y casas de 1 planta hasta 110 m², gaming exigente y fibra 1–10 Gbps.",
    limit: "No hace milagros atravesando 2 forjados de hormigón armado.",
  },
  {
    id: "wifi-mesh",
    label: "Sistema WiFi Mesh",
    speed: "400 – 2.200 Mbps",
    latency: "4 – 10 ms (Muy buena)",
    walls: "2 – 3 plantas (múltiples nodos)",
    install: "10 min vía App móvil",
    ideal: "Casas grandes de 110 a 350 m², dúplex y familias con 30–100 dispositivos.",
    limit: "Sin backhaul cableado o banda 6 GHz dedicada, la velocidad baja en cada salto.",
  },
  {
    id: "repetidor",
    label: "Repetidor / Extensor WiFi",
    speed: "120 – 450 Mbps",
    latency: "10 – 25 ms (Media)",
    walls: "1 habitación contigua",
    install: "3 min en enchufe",
    ideal: "Solución económica (< 50 €) para reforzar un dormitorio o balcón concreto.",
    limit: "Un repetidor tradicional reduce el ancho de banda al recibir y reemitir por el mismo canal.",
  },
  {
    id: "plc",
    label: "PLC Powerline (Enchufe)",
    speed: "150 – 750 Mbps reales",
    latency: "5 – 12 ms (Estable)",
    walls: "Atraviesa hormigón por cable eléctrico",
    install: "3 min directo a pared",
    ideal: "Despachos o plantas aisladas por muros gruesos donde el WiFi no llega y no hay cable Ethernet.",
    limit: "Depende del estado eléctrico; falla en regletas con filtro o circuitos en fases distintas.",
  },
  {
    id: "moca",
    label: "MoCA 2.5 (Coaxial TV)",
    speed: "1.800 – 2.500 Mbps reales",
    latency: "3 – 4 ms (Casi Ethernet)",
    walls: "Atraviesa toda la casa por antena TV",
    install: "10 min en tomas TV",
    ideal: "Backhaul ultrarrápido entre plantas sin obras aprovechando tomas de antena existentes.",
    limit: "Requiere divisores (splitters) compatibles hasta 1675 MHz y filtro PoE de entrada.",
  },
  {
    id: "cable-ap",
    label: "Cable Cat 6A + AP PoE",
    speed: "1.000 – 10.000 Mbps simétricos",
    latency: "< 1 ms (Imbatible)",
    walls: "100% inmune a muros",
    install: "Paso por tubo corrugado / PAU",
    ideal: "Estándar definitivo para reformas, teletrabajo 24/7, NAS, streaming 4K y gaming competitivo.",
    limit: "Requiere cablear o activar las tomas RJ45 ya existentes en la vivienda.",
  },
];

export default function NetworkTechComparator() {
  const [selected, setSelected] = useState(TECHS[1].id);
  const current = TECHS.find((t) => t.id === selected) || TECHS[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Comparador Técnico de Arquitecturas</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            ¿Router, Mesh, Repetidor, PLC, MoCA o Cable Ethernet?
          </h2>
        </div>
        <p className="font-mono text-xs text-slate-500">Pulsa cada tecnología para inspeccionar límites reales</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {TECHS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelected(t.id)}
            className={`rounded-full px-4 py-2 font-display text-xs font-bold transition-all ${
              selected === t.id
                ? "bg-[#061325] text-[#38bdf8] shadow-md"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0ea5e9]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-4 border border-slate-100">
          <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Velocidad real típica</p>
          <p className="mt-1 font-mono text-sm font-extrabold text-[#0284c7]">{current.speed}</p>
        </div>
        <div className="rounded-xl bg-white p-4 border border-slate-100">
          <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Latencia / Ping local</p>
          <p className="mt-1 font-mono text-sm font-extrabold text-emerald-700">{current.latency}</p>
        </div>
        <div className="rounded-xl bg-white p-4 border border-slate-100">
          <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Capacidad ante muros</p>
          <p className="mt-1 font-display text-sm font-bold text-slate-900">{current.walls}</p>
        </div>
        <div className="rounded-xl bg-white p-4 border border-slate-100">
          <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Tiempo de instalación</p>
          <p className="mt-1 font-display text-sm font-bold text-slate-900">{current.install}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800">
          <p className="font-mono text-[11px] font-bold uppercase text-emerald-800">✓ Cuándo elegirlo</p>
          <p className="mt-1">{current.ideal}</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-800">
          <p className="font-mono text-[11px] font-bold uppercase text-amber-900">⚠ Limitación técnica real</p>
          <p className="mt-1">{current.limit}</p>
        </div>
      </div>
    </div>
  );
}
