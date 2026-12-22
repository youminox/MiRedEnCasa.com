import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Catálogo Completo de Guías y Comparativas WiFi | ${SITE_DOMAIN}`,
  description:
    "Explora los 8 Hubs de conectividad doméstica de MiRedEnCasa.com: routers WiFi 6 y 7, sistemas Mesh, repetidores, PLC, puntos de acceso PoE, switches, adaptadores y cables Ethernet.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex();
  const byCluster = new Map<string, typeof published>();
  for (const a of published) {
    const arr = byCluster.get(a.cluster) || [];
    arr.push(a);
    byCluster.set(a.cluster, arr);
  }

  return (
    <div className="pb-20">
      <section className="rf-stage py-14">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-300">
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-sky-300">Guías y Categorías</span>
          </nav>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Catálogo de Guías, Rankings y Análisis de Red
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Navega por los 8 silos técnicos especializados ({published.length} publicaciones activas
            hoy, con liberación progresiva diaria).
          </p>
        </div>
      </section>

      <div className="wrap mt-10 space-y-12">
        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["sistemas-mesh"][0]} />

        {CLUSTERS.map((cluster) => {
          const items = (byCluster.get(cluster.id) || []).slice(0, 6);
          const totalInCluster = (byCluster.get(cluster.id) || []).length;
          return (
            <section
              key={cluster.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-[#0284c7]">
                    {cluster.icon} {totalInCluster} publicaciones activas
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                    {cluster.name}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-slate-600">{cluster.tagline}</p>
                </div>
                <Link
                  href={`/guias/${cluster.id}/`}
                  className="rounded-xl bg-[#061325] px-4 py-2 font-display text-xs font-bold text-[#38bdf8] hover:bg-[#0b1b32]"
                >
                  Ver las {totalInCluster} guías →
                </Link>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/${art.slug}/`}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-[#0ea5e9] hover:bg-white"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
                      {art.type === "transactional" && art.transactionalSubtype
                        ? SUBTYPE_LABELS[art.transactionalSubtype]
                        : "Guía Técnica"}
                    </span>
                    <h3 className="mt-1.5 font-display text-sm font-extrabold text-slate-900">
                      {art.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
