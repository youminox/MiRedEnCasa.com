import type { Metadata } from "next";
import Link from "next/link";
import SearchClient from "@/components/SearchClient";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Guías, Routers, Mesh y Redes | ${SITE_DOMAIN}`,
  description:
    "Encuentra al instante análisis de modelos de Amazon, comparativas de routers WiFi 6/7, sistemas Mesh, PLC Powerline, switches, cables Ethernet y soluciones de red.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
  robots: { index: true, follow: true },
};

export default function BuscadorPage() {
  const published = getPublishedArticleIndex();
  const pick = FEATURED_AMAZON_CATALOG["routers-wifi"][0];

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
            <span className="text-sky-300">Buscador</span>
          </nav>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Buscador de Guías y Comparativas
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Filtra por modelo exacto, marca, problema de conexión o categoría entre nuestras{" "}
            {published.length} publicaciones activas.
          </p>
        </div>
      </section>

      <div className="wrap mt-10 space-y-12">
        <SearchClient articles={published} />
        <AmazonProductCard product={pick} />
      </div>
    </div>
  );
}
