import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import type { ClusterDef } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export const PAGE_SIZE = 24;

export default function ClusterHubView({
  cluster,
  articles,
  currentPage,
  totalPages,
}: {
  cluster: ClusterDef;
  articles: ArticleCardDTO[];
  currentPage: number;
  totalPages: number;
}) {
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = articles.slice(start, start + PAGE_SIZE);
  const amazonPick = FEATURED_AMAZON_CATALOG[cluster.id]?.[0];

  return (
    <div className="pb-20">
      <section className="rf-stage py-14">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="mb-4 flex items-center gap-2 font-mono text-xs text-slate-300">
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias/" className="hover:text-[#38bdf8]">
              Guías
            </Link>
            <span>/</span>
            <span className="text-sky-300">{cluster.shortName}</span>
          </nav>

          <span className="inline-flex rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-xs font-bold text-sky-300">
            {cluster.icon} Categoría Especializada · {articles.length} guías activas
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-300">{cluster.description}</p>
        </div>
      </section>

      <div className="wrap mt-10">
        {amazonPick && (
          <div className="mb-10">
            <AmazonProductCard product={amazonPick} />
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((art) => (
            <article key={art.slug} className="tech-card spot flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image && (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase">
                    <span
                      className={
                        art.type === "transactional"
                          ? "rounded bg-amber-100 px-2 py-0.5 text-amber-900"
                          : "rounded bg-sky-100 px-2 py-0.5 text-sky-900"
                      }
                    >
                      {art.type === "transactional" && art.transactionalSubtype
                        ? SUBTYPE_LABELS[art.transactionalSubtype]
                        : "Guía Técnica"}
                    </span>
                    <span className="text-slate-400">{art.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-extrabold text-slate-900">
                    <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                      {art.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {art.metaDescription}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-slate-400">{art.releaseAt}</span>
                  <Link href={`/${art.slug}/`} className="font-display font-bold text-[#0284c7] hover:underline">
                    Leer guía →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Crawlable HTML Pagination (<= 24 cards per page) */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de categoría"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href = p === 1 ? `/guias/${cluster.id}/` : `/guias/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                    p === currentPage
                      ? "bg-[#061325] text-[#38bdf8]"
                      : "border border-slate-300 bg-white text-slate-700 hover:border-[#0ea5e9]"
                  }`}
                >
                  Página {p}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
