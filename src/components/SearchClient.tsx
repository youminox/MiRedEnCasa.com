"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CLUSTERS } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function SearchClient({ articles }: { articles: ArticleCardDTO[] }) {
  const [query, setQuery] = useState("");
  const [clusterFilter, setClusterFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "transactional" | "informational">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (clusterFilter !== "all" && a.cluster !== clusterFilter) return false;
      if (typeFilter !== "all" && a.type !== typeFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.primaryKeyword.toLowerCase().includes(q) ||
        a.metaDescription.toLowerCase().includes(q)
      );
    });
  }, [articles, query, clusterFilter, typeFilter]);

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="grid gap-3 md:grid-cols-[1fr_220px_190px]">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar modelo, marca o problema (ej: Deco X50, Cat 6A, bufferbloat, PLC...)"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-[#0ea5e9] focus:bg-white focus:outline-none"
          />
          <select
            value={clusterFilter}
            onChange={(e) => setClusterFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">Todas las categorías ({articles.length})</option>
            {CLUSTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortName}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "all" | "transactional" | "informational")}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">Todos los formatos</option>
            <option value="transactional">Comparativas & Análisis</option>
            <option value="informational">Guías Técnicas</option>
          </select>
        </div>
        <p className="mt-3 font-mono text-xs text-slate-500">
          Mostrando {Math.min(filtered.length, 48)} de {filtered.length} resultados activos
        </p>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 48).map((art) => (
          <article key={art.slug} className="tech-card flex flex-col justify-between p-5">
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
              <h2 className="mt-2.5 font-display text-base font-extrabold text-slate-900">
                <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                  {art.title}
                </Link>
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{art.metaDescription}</p>
            </div>
            <Link
              href={`/${art.slug}/`}
              className="mt-4 inline-block font-display text-xs font-bold text-[#0284c7] hover:underline"
            >
              Leer análisis completo →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
