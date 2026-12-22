import type { Metadata } from "next";
import Link from "next/link";
import HomeNetworkPlanner from "@/components/HomeNetworkPlanner";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Planificador Interactivo de Cobertura WiFi por m² | ${SITE_DOMAIN}`,
  description:
    "Calcula qué router neutro, sistema WiFi Mesh, PLC Powerline, MoCA coaxial o punto de acceso PoE necesita tu casa según metros cuadrados, plantas, muros y dispositivos.",
  alternates: { canonical: `${SITE_URL}/planificador/` },
  robots: { index: true, follow: true },
};

export default function PlanificadorPage() {
  const topPicks = [
    FEATURED_AMAZON_CATALOG["sistemas-mesh"][0],
    FEATURED_AMAZON_CATALOG["routers-wifi"][1],
  ];

  return (
    <div className="pb-20">
      <section className="rf-stage py-12">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-300">
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-sky-300">Planificador Interactivo</span>
          </nav>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Planificador Interactivo de Red y Cobertura WiFi
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Indica las dimensiones, pisos, materiales de paredes y cantidad de dispositivos de tu
            hogar para obtener un diagnóstico instantáneo y los modelos exactos recomendados.
          </p>
        </div>
      </section>

      <div className="wrap mt-10 space-y-12">
        <HomeNetworkPlanner />

        <section>
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Equipos de referencia más versátiles en viviendas hispanas
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {topPicks.map((p) => (
              <AmazonProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
