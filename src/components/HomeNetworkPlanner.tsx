"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";
import type { AmazonLinkSpec } from "@/lib/amazon";

type AreaOption = "lt60" | "60-110" | "110-180" | "180-300" | "gt300";
type RoomsOption = "1-2" | "3-4" | "5-6" | "7+";
type FloorsOption = "1" | "2" | "3+";
type WallOption = "pladur" | "ladrillo" | "hormigon";
type DevicesOption = "1-15" | "15-35" | "35-60+";
type SpeedOption = "lte300" | "600-1000" | "multigig" | "4g5g";
type WiringOption = "none" | "ethernet" | "coaxial";

interface PlannerRecCard extends AmazonLinkSpec {
  role: string;
  name: string;
  why: string;
}

interface PlannerResult {
  topologyTitle: string;
  attenuationLabel: string;
  attenuationSeverity: "low" | "medium" | "high";
  summary: string;
  nodesCount: string;
  keyTip: string;
  guideSlug: string;
  guideLabel: string;
  cards: PlannerRecCard[];
}

function computeRecommendation(params: {
  area: AreaOption;
  rooms: RoomsOption;
  floors: FloorsOption;
  walls: WallOption;
  devices: DevicesOption;
  speed: SpeedOption;
  wiring: WiringOption;
}): PlannerResult {
  const { area, rooms, floors, walls, devices, speed, wiring } = params;

  const isSmallSingleFloor =
    (area === "lt60" || area === "60-110") &&
    floors === "1" &&
    walls !== "hormigon" &&
    (rooms === "1-2" || rooms === "3-4");

  const isRuralSim = speed === "4g5g";
  const isHeavyConcrete = walls === "hormigon";
  const isMultiFloor = floors === "2" || floors === "3+";
  const isLargeHome = area === "180-300" || area === "gt300" || rooms === "7+";
  const isHighDemand = speed === "multigig" || devices === "35-60+";

  if (isRuralSim) {
    return {
      topologyTitle: isMultiFloor || isLargeHome
        ? "Router 4G+/5G con SIM + Sistema WiFi Mesh Secundario"
        : "Router 4G+/5G con Ranura SIM y Antenas Externas",
      attenuationLabel: isHeavyConcrete
        ? "Alta atenuación interior (-18 a -25 dB) + recepción móvil"
        : "Recepción móvil prioritaria junto a ventana",
      attenuationSeverity: isHeavyConcrete ? "high" : "medium",
      summary:
        "Sin fibra óptica, el factor crítico es colocar el router 4G/5G junto a la ventana orientada a la antena de telefonía (o con antena MIMO exterior) y repartir después la señal por cable o nodos Mesh si la vivienda tiene varias plantas.",
      nodesCount: isMultiFloor || isLargeHome ? "1 Router 4G/5G + 2 nodos Mesh" : "1 Router 4G+/5G",
      keyTip:
        "Desactiva el WiFi redundante si añades nodos Mesh en modo Punto de Acceso y añade un Mini UPS 12V si en tu zona hay microcortes eléctricos.",
      guideSlug: "mejores-routers-4g-5g-sim-casa",
      guideLabel: "Ver guía de routers 4G y 5G con tarjeta SIM",
      cards: [
        {
          role: "Calidad-Precio 4G+ SIM",
          name: "TP-Link Archer MR600 (4G+ Cat6 Gigabit)",
          why: "Agregación de portadoras 4G+ hasta 300 Mbps, 4 puertos Gigabit y compatibilidad OneMesh.",
          queryES: "TP-Link Archer MR600 router 4G SIM",
          queryUS: "TP-Link Archer MR600 4G LTE router",
        },
        {
          role: "Máxima Velocidad 5G SIM",
          name: "TP-Link Archer NX200 (Router 5G WiFi 6)",
          why: "Ideal si tienes cobertura 5G NSA/SA con puertos Gigabit y WiFi 6 AX1800 estable.",
          queryES: "TP-Link Archer NX200 router 5G SIM",
          queryUS: "TP-Link Archer NX200 5G WiFi 6 router",
        },
        {
          role: "Respaldo Eléctrico",
          name: "Mini UPS DC 12V (Marsriva / Shanqiu) para Router",
          why: "Mantiene tu router 4G/5G operativo durante 4 a 8 horas si se corta la luz.",
          queryES: "Mini UPS 12V router WiFi",
          queryUS: "Mini UPS 12V battery backup router",
        },
      ],
    };
  }

  if (isSmallSingleFloor) {
    return {
      topologyTitle: isHighDemand
        ? "1 Router Neutro WiFi 7 Tri-Banda (Puertos 2.5G)"
        : "1 Router Neutro WiFi 6 AX3000 Centrado",
      attenuationLabel: walls === "pladur" ? "Baja (-3 a -6 dB por tabique)" : "Moderada (-8 a -12 dB en ladrillo)",
      attenuationSeverity: "low",
      summary:
        "Para una vivienda de una sola planta hasta 110 m² sin hormigón armado, un único router neutro de calidad colocado en una zona central y elevada rinde mejor y con menor latencia que un repetidor barato o varios nodos pegados.",
      nodesCount: "1 unidad central (sin saltos inalámbricos extra)",
      keyTip:
        "Pon el router de tu operadora en modo Bridge (monopuesto) para evitar Doble NAT y cablea el PC o consola principal con latiguillo Cat 6A de cobre puro.",
      guideSlug: isHighDemand ? "mejores-routers-wifi-7-amazon" : "mejores-routers-wifi-calidad-precio-casa",
      guideLabel: isHighDemand ? "Ver comparativa de Routers WiFi 7" : "Ver ranking de Routers WiFi calidad-precio",
      cards: [
        {
          role: "Opción Calidad-Precio",
          name: "TP-Link Archer AX55 (AX3000 WiFi 6)",
          why: "Cubre 60–110 m² con soltura, canal 160 MHz, 4 puertos Gigabit y servidor VPN integrado.",
          queryES: "TP-Link Archer AX55 router WiFi 6",
          queryUS: "TP-Link Archer AX55 AX3000 WiFi 6 router",
        },
        {
          role: "Máximo Rendimiento WiFi 7",
          name: "TP-Link Archer BE550 (BE9300 Tri-Banda 2.5G)",
          why: "Banda de 6 GHz libre de vecinos, operación MLO y 5 puertos de 2.5 Gbps para futuro.",
          queryES: "TP-Link Archer BE550 router WiFi 7",
          queryUS: "TP-Link Archer BE550 BE9300 WiFi 7 router",
        },
        {
          role: "Cableado Directo PC/TV",
          name: "Cable Matters Cat 6A S/FTP Cobre Puro",
          why: "Elimina la variabilidad del WiFi en tu escritorio o consola con 10 Gbps certificados.",
          queryES: "Cable Matters cable ethernet Cat 6A cobre",
          queryUS: "Cable Matters Cat6A shielded ethernet cable",
        },
      ],
    };
  }

  if (wiring === "ethernet" && (isLargeHome || isMultiFloor || isHeavyConcrete)) {
    return {
      topologyTitle: isHighDemand
        ? "Red Mesh WiFi 7 con Backhaul Cableado Ethernet (o Puntos de Acceso PoE)"
        : "Sistema WiFi Mesh AX3000/6E con Backhaul Cableado RJ45",
      attenuationLabel: isHeavyConcrete
        ? "Crítica en aire (-20 dB), pero 0% pérdida gracias a tus tomas RJ45"
        : "Moderada-Alta en aire, resuelta 100% con enlaces cableados",
      attenuationSeverity: isHeavyConcrete ? "high" : "medium",
      summary:
        "Tener tomas RJ45 en las habitaciones es el escenario ideal: conecta cada nodo Mesh o Punto de Acceso PoE al cable de pared mediante un switch en el cuadro de entrada (PAU) y disfrutarás del 100% de tu fibra en todas las plantas sin pérdida por muros.",
      nodesCount: floors === "3+" || isLargeHome ? "3 nodos / APs cableados + Switch" : "2 nodos / APs cableados + Switch",
      keyTip:
        "Si eliges puntos de acceso de techo como Ubiquiti UniFi U6 Pro o TP-Link Omada EAP650, usa un Switch PoE+ sin ventilador en el cuadro para alimentarlos sin enchufes extra.",
      guideSlug: "mejores-puntos-acceso-wifi-poe-casa",
      guideLabel: "Ver guía de Puntos de Acceso PoE y Backhaul Cableado",
      cards: [
        {
          role: "Mesh Plug & Play Cableado",
          name: "TP-Link Deco X50 (Pack 3) — 3 Puertos Gigabit/Nodo",
          why: "Soporta backhaul Ethernet directo con cambio transparente de nodo en toda la casa.",
          queryES: "TP-Link Deco X50 pack 3 WiFi 6",
          queryUS: "TP-Link Deco X50 3-pack WiFi 6 Mesh",
        },
        {
          role: "Prosumer Techo PoE",
          name: "Ubiquiti UniFi U6 Pro + Cloud Gateway Ultra",
          why: "Estabilidad empresarial, VLANs para domótica y soporte para +60 dispositivos sin cortes.",
          queryES: "Ubiquiti UniFi U6 Pro punto acceso",
          queryUS: "Ubiquiti UniFi U6 Pro access point",
        },
        {
          role: "Switch para Cuadro PAU",
          name: isHighDemand
            ? "TP-Link TL-SG105-M2 (Switch 2.5G Multi-Gigabit)"
            : "TP-Link TL-SG108 (Switch 8 Puertos Gigabit Metálico)",
          why: "Activa simultáneamente todas las tomas RJ45 de las habitaciones con 0 dB de ruido.",
          queryES: isHighDemand ? "TP-Link TL-SG105-M2 switch 2.5G" : "TP-Link TL-SG108 switch gigabit",
          queryUS: isHighDemand ? "TP-Link TL-SG105-M2 2.5G switch" : "TP-Link TL-SG108 8 port gigabit switch",
        },
      ],
    };
  }

  if (wiring === "coaxial" && (isHeavyConcrete || isMultiFloor)) {
    return {
      topologyTitle: "Red Troncal MoCA 2.5 por Coaxial TV + Sistema WiFi Mesh",
      attenuationLabel: "Alta atenuación por muros (-18 a -25 dB) resuelta vía cable coaxial",
      attenuationSeverity: "high",
      summary:
        "Cuando hay paredes gruesas o varios pisos sin cable Ethernet, las tomas de antena coaxial existentes permiten crear un backhaul de 2.5 Gbps y 3 ms de ping con adaptadores MoCA 2.5, superando ampliamente a cualquier repetidor o PLC eléctrico.",
      nodesCount: "Kit 2 adaptadores MoCA 2.5 + 2–3 nodos Mesh",
      keyTip:
        "Instala un filtro MoCA PoE en la entrada principal de antena para aislar tu red doméstica del resto del edificio y garantizar privacidad total.",
      guideSlug: "mejores-sistemas-wifi-mesh-casa-dos-tres-plantas",
      guideLabel: "Ver guía de WiFi para casas de 2 y 3 plantas con muros gruesos",
      cards: [
        {
          role: "Troncal 2.5 Gbps Coaxial",
          name: "ScreenBeam / goCoax Adaptador MoCA 2.5 (Pack 2)",
          why: "Lleva internet Gigabit/2.5G entre pisos usando el cable de antena de TV ya empotrado.",
          queryES: "goCoax ScreenBeam adaptador MoCA 2.5",
          queryUS: "ScreenBeam MoCA 2.5 adapter starter kit",
        },
        {
          role: "Red WiFi Unificada",
          name: "TP-Link Deco X50 (Pack 2 o 3) WiFi 6",
          why: "Conecta cada satélite al adaptador MoCA para lograr velocidad plena en plantas alejadas.",
          queryES: "TP-Link Deco X50 pack 2 WiFi 6",
          queryUS: "TP-Link Deco X50 2-pack WiFi 6 Mesh",
        },
        {
          role: "Expansión Escritorio",
          name: "TP-Link TL-SG105 / TL-SG108 Switch Gigabit",
          why: "Divide la salida del MoCA para alimentar nodo Mesh, PC y Smart TV por cable.",
          queryES: "TP-Link TL-SG105 switch 5 puertos gigabit",
          queryUS: "TP-Link TL-SG105 5 port gigabit switch",
        },
      ],
    };
  }

  if (isHeavyConcrete && wiring === "none") {
    return {
      topologyTitle: "Sistema Mesh Híbrido con PLC G.hn (o Kit PLC AV1300/G.hn + Mesh)",
      attenuationLabel: "Muy Alta (-18 a -26 dB en hormigón armado / suelo radiante)",
      attenuationSeverity: "high",
      summary:
        "El hormigón armado y el suelo radiante absorben la banda de 5 GHz/6 GHz entre plantas. Si no puedes pasar cable Ethernet ni tienes coaxial, un sistema Mesh híbrido con PLC eléctrico integrado (como Deco PX50) combina red inalámbrica y red eléctrica para cruzar los forjados.",
      nodesCount: floors === "3+" || isLargeHome ? "3 nodos Mesh híbridos PLC G.hn" : "2–3 nodos Mesh + PLC G.hn",
      keyTip:
        "Enchufa los adaptadores PLC SIEMPRE directos a la toma de pared (jamás en regletas con protector de sobretensión) y asegúrate de que pertenezcan al mismo cuadro eléctrico.",
      guideSlug: "mejores-plc-powerline-internet-enchufe",
      guideLabel: "Ver comparativa de PLC Powerline y Mesh híbrido",
      cards: [
        {
          role: "Solución Híbrida Top",
          name: "TP-Link Deco PX50 (Mesh WiFi 6 + PLC G.hn 1500)",
          why: "Combina backhaul WiFi y red eléctrica G.hn simultáneamente para perforar forjados de hormigón.",
          queryES: "TP-Link Deco PX50 Mesh PLC G.hn",
          queryUS: "TP-Link Deco PX50 AX3000 Powerline Mesh",
        },
        {
          role: "Alternativa PLC + WiFi",
          name: "TP-Link TL-WPA8631P Kit (PLC AV1300 + Enchufe)",
          why: "Lleva 3 puertos Gigabit y WiFi doble banda al piso difícil sin perder el enchufe de pared.",
          queryES: "TP-Link TL-WPA8631P Kit PLC",
          queryUS: "TP-Link TL-WPA8631P AV1300 Powerline WiFi",
        },
        {
          role: "Backhaul Tri-Banda WiFi 7",
          name: "TP-Link Deco BE65 / BE63 (Pack 3 Tri-Banda)",
          why: "Si el cableado eléctrico tiene fases separadas, su backhaul MLO maximiza el enlace aéreo.",
          queryES: "TP-Link Deco BE65 WiFi 7 pack 3",
          queryUS: "TP-Link Deco BE63 WiFi 7 3-pack",
        },
      ],
    };
  }

  // Default: Medium to Large homes (110–300+ m² or 2-3 floors) -> WiFi Mesh Tri-Band / WiFi 6/7
  return {
    topologyTitle: isHighDemand
      ? "Sistema WiFi Mesh Tri-Banda WiFi 6E / WiFi 7 (Pack 3 Nodos)"
      : "Sistema WiFi 6 Mesh AX3000 (Pack 2 o 3 Nodos)",
    attenuationLabel: isMultiFloor
      ? "Moderada-Alta (-12 a -18 dB entre forjados y habitaciones)"
      : "Moderada (-8 a -14 dB por distancia y tabiques)",
    attenuationSeverity: isMultiFloor ? "medium" : "low",
    summary:
      "Tu vivienda supera el radio óptimo de un único router doméstico. Un sistema WiFi Mesh crea una sola red unificada con roaming automático (802.11k/v/r) para moverte entre estancias y pisos sin cortes en videollamadas ni bajones de velocidad.",
    nodesCount: floors === "3+" || isLargeHome ? "Pack de 3 nodos Mesh" : "Pack de 2 a 3 nodos Mesh",
    keyTip:
      "Coloca el nodo satélite a medio camino donde aún reciba señal fuerte (-60 dBm), nunca dentro de la habitación que ya está sin cobertura.",
    guideSlug: "mejores-sistemas-wifi-mesh-casa",
    guideLabel: "Ver ranking definitivo de Sistemas WiFi Mesh",
    cards: [
      {
        role: "Mejor Calidad-Precio",
        name: "TP-Link Deco X50 (Pack 3 — WiFi 6 AX3000)",
        why: "Equilibrio insuperable entre alcance, estabilidad con +50 dispositivos y 3 puertos Gigabit por nodo.",
        queryES: "TP-Link Deco X50 pack 3 WiFi 6 Mesh",
        queryUS: "TP-Link Deco X50 AX3000 3-pack Mesh",
      },
      {
        role: isHighDemand ? "Top WiFi 7 Tri-Banda" : "Sencillez + Domótica",
        name: isHighDemand
          ? "TP-Link Deco BE65 / BE63 (WiFi 7 Tri-Banda 2.5G)"
          : "Amazon eero 6+ (Pack 3 — Hub Zigbee/Thread)",
        why: isHighDemand
          ? "Banda de 6 GHz dedicada para el backhaul entre nodos y puertos de 2.5 Gbps."
          : "Instalación ultrarrápida, diseño discreto y estabilidad excepcional en casas familiares.",
        queryES: isHighDemand ? "TP-Link Deco BE65 WiFi 7 Mesh" : "Amazon eero 6+ pack 3",
        queryUS: isHighDemand ? "TP-Link Deco BE63 WiFi 7 Mesh" : "Amazon eero 6+ 3-pack",
      },
      {
        role: "Complemento Escritorio",
        name: "TP-Link TL-SG108 Switch Gigabit + Latiguillo Cat 6A",
        why: "Conecta PC, consola y Smart TV por cable al nodo satélite más cercano para ping mínimo.",
        queryES: "TP-Link TL-SG108 switch gigabit",
        queryUS: "TP-Link TL-SG108 8 port gigabit switch",
      },
    ],
  };
}

export default function HomeNetworkPlanner() {
  const [area, setArea] = useState<AreaOption>("110-180");
  const [rooms, setRooms] = useState<RoomsOption>("3-4");
  const [floors, setFloors] = useState<FloorsOption>("2");
  const [walls, setWalls] = useState<WallOption>("ladrillo");
  const [devices, setDevices] = useState<DevicesOption>("15-35");
  const [speed, setSpeed] = useState<SpeedOption>("600-1000");
  const [wiring, setWiring] = useState<WiringOption>("none");

  const rec = useMemo(
    () => computeRecommendation({ area, rooms, floors, walls, devices, speed, wiring }),
    [area, rooms, floors, walls, devices, speed, wiring]
  );

  const chatPrompt = `Hola, tengo una vivienda de ${area}, ${rooms} habitaciones, ${floors} planta(s), paredes de ${walls}, ${devices} dispositivos, internet ${speed} y cableado ${wiring}. ¿Me confirmas la mejor configuración y dónde colocar los equipos?`;

  return (
    <div
      id="planificador"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5"
    >
      <div className="bg-[#061325] px-6 py-6 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#38bdf8]">
              Herramienta Interactiva Gratuita · MiRedEnCasa.com
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
              Planificador de Conectividad y Cobertura WiFi para tu Casa
            </h2>
          </div>
          <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            Cálculo Instantáneo RF
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">
          Ajusta los metros cuadrados, habitaciones, pisos, tipo de paredes y dispositivos de tu
          hogar para recibir la arquitectura exacta (Router, Mesh, PLC, MoCA o PoE) y los equipos
          recomendados.
        </p>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr]">
        {/* Left Controls */}
        <div className="space-y-5">
          <div>
            <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
              1. Metros cuadrados de la vivienda
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                { v: "lt60", l: "< 60 m²" },
                { v: "60-110", l: "60–110 m²" },
                { v: "110-180", l: "110–180 m²" },
                { v: "180-300", l: "180–300 m²" },
                { v: "gt300", l: "> 300 m² / jardín" },
              ].map((opt) => (
                <button
                  key={opt.v}
                  type="button"
                  onClick={() => setArea(opt.v as AreaOption)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                    area === opt.v
                      ? "border-[#0ea5e9] bg-sky-50 text-[#0369a1]"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {opt.l}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Habitaciones / estancias
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["1-2", "3-4", "5-6", "7+"] as RoomsOption[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRooms(r)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      rooms === r
                        ? "border-[#0ea5e9] bg-sky-50 text-[#0369a1]"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {r} hab.
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                3. Pisos / plantas
              </label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { v: "1", l: "1 planta" },
                  { v: "2", l: "2 plantas" },
                  { v: "3+", l: "3+ / sótano" },
                ].map((f) => (
                  <button
                    key={f.v}
                    type="button"
                    onClick={() => setFloors(f.v as FloorsOption)}
                    className={`rounded-xl border px-2 py-2 text-xs font-bold ${
                      floors === f.v
                        ? "border-[#0ea5e9] bg-sky-50 text-[#0369a1]"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {f.l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
              4. Tipo de paredes y estructura
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { v: "pladur", l: "Pladur / drywall ligero" },
                { v: "ladrillo", l: "Ladrillo estándar" },
                { v: "hormigon", l: "Hormigón armado / gruesas" },
              ].map((w) => (
                <button
                  key={w.v}
                  type="button"
                  onClick={() => setWalls(w.v as WallOption)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                    walls === w.v
                      ? "border-[#0ea5e9] bg-sky-50 text-[#0369a1]"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  {w.l}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                5. Dispositivos conectados
              </label>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {[
                  { v: "1-15", l: "1–15" },
                  { v: "15-35", l: "15–35" },
                  { v: "35-60+", l: "35–60+" },
                ].map((d) => (
                  <button
                    key={d.v}
                    type="button"
                    onClick={() => setDevices(d.v as DevicesOption)}
                    className={`rounded-xl border px-2 py-2 text-xs font-bold ${
                      devices === d.v
                        ? "border-[#0ea5e9] bg-sky-50 text-[#0369a1]"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {d.l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                6. Conexión contratada
              </label>
              <select
                value={speed}
                onChange={(e) => setSpeed(e.target.value as SpeedOption)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0ea5e9] focus:outline-none"
              >
                <option value="lte300">Fibra / Cable hasta 300 Mbps</option>
                <option value="600-1000">Fibra 600 Mbps – 1 Gbps</option>
                <option value="multigig">Fibra Multi-Gigabit (2.5–10 Gbps)</option>
                <option value="4g5g">Sin fibra (SIM 4G/5G rural)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
              7. Tomas ya existentes en las habitaciones
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                { v: "none", l: "Sin tomas de red" },
                { v: "ethernet", l: "Tomas RJ45 Ethernet" },
                { v: "coaxial", l: "Tomas Coaxial TV" },
              ].map((c) => (
                <button
                  key={c.v}
                  type="button"
                  onClick={() => setWiring(c.v as WiringOption)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-bold ${
                    wiring === c.v
                      ? "border-[#10b981] bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  {c.l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Recommendation Output */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
                Solución Recomendada
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  rec.attenuationSeverity === "high"
                    ? "bg-rose-100 text-rose-800"
                    : rec.attenuationSeverity === "medium"
                    ? "bg-amber-100 text-amber-900"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {rec.nodesCount}
              </span>
            </div>

            <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
              {rec.topologyTitle}
            </h3>
            <p className="mt-1 font-mono text-xs text-slate-500">
              Atenuación estimada: {rec.attenuationLabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{rec.summary}</p>

            <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/80 p-3.5 text-xs text-slate-800">
              <strong className="text-[#0369a1]">Consejo clave de instalación: </strong>
              {rec.keyTip}
            </div>

            <div className="mt-5 space-y-3">
              {rec.cards.map((card) => (
                <div
                  key={card.name}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                      {card.role}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">Amazon ES / US</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-extrabold text-slate-900">
                    {card.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">{card.why}</p>
                  <div className="mt-2.5">
                    <AmazonButton spec={card} label="Ver en Amazon" compact />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <Link
              href={`/${rec.guideSlug}/`}
              className="font-display text-xs font-extrabold text-[#0284c7] hover:underline"
            >
              {rec.guideLabel} →
            </Link>
            <button
              type="button"
              onClick={() => openChat(chatPrompt)}
              className="rounded-xl bg-[#061325] px-3.5 py-2 font-display text-xs font-bold text-white hover:bg-[#0b1b32]"
            >
              Afinar mi plano con el Chat IA →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
