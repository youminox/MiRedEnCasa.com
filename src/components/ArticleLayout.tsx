import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#061325] text-xs uppercase tracking-wider text-[#38bdf8]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-slate-700 ${ci === 0 ? "font-semibold text-slate-900" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon = FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["routers-wifi"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis del modelo y alternativas directas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara"
          : "Análisis detallado de los modelos en Amazon",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-20">
      <ReadingProgress />

      {/* Header Variant: Rich Typographic Dark Stage (With or Without Photo) */}
      <header className="rf-stage border-b border-slate-800 py-12 sm:py-16">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Migas de pan" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias/" className="hover:text-[#38bdf8]">
              Guías
            </Link>
            <span>/</span>
            <Link href={`/guias/${cluster.id}/`} className="hover:text-[#38bdf8]">
              {cluster.shortName}
            </Link>
          </nav>

          <div className={hasPhoto ? "grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]" : "max-w-4xl"}>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-[11px] font-bold text-sky-300">
                  {cluster.icon} {cluster.shortName}
                </span>
                {article.type === "transactional" && article.transactionalSubtype ? (
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-bold text-amber-200">
                    {SUBTYPE_LABELS[article.transactionalSubtype]}
                  </span>
                ) : (
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-200">
                    Guía Técnica & Diagnóstico
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                {article.title}
              </h1>

              <p className="mt-4 text-base text-slate-300 sm:text-lg">{article.metaDescription}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
                <span>Actualizado: {article.updatedAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <span>Equipo Técnico {SITE_DOMAIN}</span>
              </div>

              {article.networkSpecsBadge && (
                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {article.networkSpecsBadge.wifiStandard && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase text-sky-300">Estándar / Tech</p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.networkSpecsBadge.wifiStandard}
                      </p>
                    </div>
                  )}
                  {article.networkSpecsBadge.coverageArea && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase text-emerald-300">Cobertura / Uso</p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.networkSpecsBadge.coverageArea}
                      </p>
                    </div>
                  )}
                  {article.networkSpecsBadge.portsSpec && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase text-amber-300">Puertos / Enlace</p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.networkSpecsBadge.portsSpec}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 840}
                  height={article.imageHeight || 560}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          {/* Transparent Amazon Affiliate Disclosure */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <strong>Transparencia:</strong> {SITE_DOMAIN} participa en el Programa de Afiliados de
            Amazon España y Amazon USA. Si compras a través de nuestros enlaces podemos recibir una
            pequeña comisión sin ningún coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="underline hover:text-slate-900">
              Más información
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box (Featured Snippets & Retention) */}
          <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-6 shadow-xs">
            <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0284c7]">
              {article.type === "transactional"
                ? "⚡ Veredicto Rápido y Puntos Clave"
                : "⚡ Respuesta Directa y Resumen Técnico"}
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-slate-800">{article.directAnswer}</p>
          </section>

          {/* Jump-Link Table of Contents */}
          {tocItems.length >= 2 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-7 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Índice de contenidos
              </p>
              <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-baseline gap-2 text-slate-700 hover:text-[#0284c7] hover:underline"
                    >
                      <span className="font-mono text-xs font-bold text-[#0ea5e9]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Transactional Top Comparison Table */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Tabla comparativa rápida de modelos recomendados
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Products Deep Dive Cards */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-10 scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {article.transactionalSubtype === "single-product"
                  ? "Análisis profundo del modelo protagonista y rivales directos"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Comparativa individual de los modelos enfrentados"
                  : "Análisis detallado de los mejores modelos en Amazon"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      {prod.badge && (
                        <span className="inline-flex rounded-full bg-amber-100 px-3 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                          {prod.badge}
                        </span>
                      )}
                      <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                        {idx + 1}. {prod.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#0284c7]">
                        Ideal para: {prod.bestFor}
                      </p>
                    </div>
                    {prod.priceRange && (
                      <span className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-bold text-slate-700">
                        {prod.priceRange}
                      </span>
                    )}
                  </div>

                  {(prod.wifiStandard || prod.coverageArea || prod.portsSpec) && (
                    <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-3">
                      {prod.wifiStandard && (
                        <div>
                          <span className="font-mono text-[10px] uppercase text-slate-400">Estándar</span>
                          <p className="font-semibold text-slate-800">{prod.wifiStandard}</p>
                        </div>
                      )}
                      {prod.coverageArea && (
                        <div>
                          <span className="font-mono text-[10px] uppercase text-slate-400">Cobertura / Alcance</span>
                          <p className="font-semibold text-slate-800">{prod.coverageArea}</p>
                        </div>
                      )}
                      {prod.portsSpec && (
                        <div>
                          <span className="font-mono text-[10px] uppercase text-slate-400">Puertos / Interfaz</span>
                          <p className="font-semibold text-slate-800">{prod.portsSpec}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{prod.analysis}</p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <ul className="mt-4 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                      {prod.keySpecs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <span className="font-bold text-[#0ea5e9]">•</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                      <p className="font-mono text-[11px] font-bold uppercase text-emerald-800">
                        ✓ Puntos fuertes
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-800">
                        {prod.pros.map((pro) => (
                          <li key={pro}>+ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
                      <p className="font-mono text-[11px] font-bold uppercase text-rose-800">
                        ✕ Puntos a mejorar
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-800">
                        {prod.cons.map((con) => (
                          <li key={con}>- {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <AmazonButton
                      spec={{
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                      }}
                      label="Ver precio y disponibilidad en Amazon"
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Editorial Sections (Both Informational & Transactional) */}
          <div className="mt-10 space-y-9">
            {(article.sections || []).map((sec, sIdx) => {
              const secId = sec.id || slugifyHeading(sec.heading);
              const HeadingTag = sec.level === 3 ? "h3" : "h2";
              return (
                <section key={`${secId}-${sIdx}`} id={secId} className="scroll-mt-24">
                  <HeadingTag
                    className={
                      sec.level === 3
                        ? "font-display text-xl font-bold text-slate-900"
                        : "font-display text-2xl font-extrabold text-slate-900"
                    }
                  >
                    {sec.heading}
                  </HeadingTag>

                  {(sec.paragraphs || []).map((p, pIdx) => (
                    <p key={pIdx} className="mt-3.5 text-[15.5px] leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-bold text-[#0ea5e9]">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/75 p-5">
                      <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-amber-900">
                        💡 {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{sec.callout.text}</p>
                    </div>
                  )}

                  {sec.table && <DataTable table={sec.table} />}

                  {/* Inject contextual Amazon card inside informational articles after section 2 */}
                  {article.type === "informational" && sIdx === 1 && fallbackAmazon[0] && (
                    <div className="mt-7">
                      <AmazonProductCard product={fallbackAmazon[0]} compact />
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Informational fallback contextual Amazon card if article had < 2 sections */}
          {article.type === "informational" && (article.sections || []).length < 2 && fallbackAmazon[0] && (
            <div className="mt-8">
              <AmazonProductCard product={fallbackAmazon[0]} compact />
            </div>
          )}

          {/* Buyer's Guide Section (Transactional) */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="mt-11 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {article.buyersGuide.heading}
              </h2>
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx} className="mt-3.5 text-[15px] leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          )}

          {/* Interactive FAQ Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-11 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-[#0ea5e9]"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900 flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span className="font-mono text-lg text-[#0ea5e9] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Author & Editorial Methodology Box */}
          <aside className="mt-12 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-200">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#38bdf8]">
              Metodología Editorial y Autoría · {SITE_DOMAIN}
            </p>
            <p className="mt-2 font-display text-lg font-bold text-white">
              Equipo Técnico de {SITE_DOMAIN} ({LEGAL_OWNER.name})
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Nuestros análisis se basan en hojas de especificaciones verificadas de fabricantes
              (TP-Link, ASUS, Netgear, Ubiquiti, Xiaomi, Huawei, AVM FRITZ!, UGREEN, Cable
              Matters), comportamiento real en bandas 2.4/5/6 GHz y criterios estrictos de relación
              calidad-precio en viviendas de España y Latinoamérica.{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-sky-300 underline">
                Conoce cómo evaluamos cada equipo →
              </Link>
            </p>
          </aside>
        </article>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-22 lg:self-start">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/75 p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
              Herramienta Recomendada
            </p>
            <h3 className="mt-1.5 font-display text-lg font-extrabold text-slate-900">
              ¿No sabes qué equipo cabe en tu vivienda?
            </h3>
            <p className="mt-1.5 text-xs text-slate-600">
              Introduce tus m², plantas, muros y dispositivos para ver la topología óptima al instante.
            </p>
            <Link
              href="/planificador/"
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#061325] px-4 py-2.5 font-display text-xs font-extrabold text-[#38bdf8] hover:bg-[#0b1b32]"
            >
              🧭 Abrir Planificador por m²
            </Link>
          </div>

          {fallbackAmazon[1] && <AmazonProductCard product={fallbackAmazon[1]} compact />}

          {related.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Guías Relacionadas en {cluster.shortName}
              </p>
              <ul className="mt-3 space-y-3">
                {related.map((rel) => (
                  <li key={rel.slug} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                    <Link
                      href={`/${rel.slug}/`}
                      className="block font-display text-sm font-bold text-slate-900 hover:text-[#0284c7]"
                    >
                      {rel.title}
                    </Link>
                    <span className="font-mono text-[10px] text-slate-400">
                      {rel.type === "transactional" ? "Comparativa / Análisis" : "Guía Técnica"} ·{" "}
                      {rel.readTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
