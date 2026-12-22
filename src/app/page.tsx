import type { Metadata } from "next";
import Link from "next/link";
import SignalHero from "@/components/SignalHero";
import HomeNetworkPlanner from "@/components/HomeNetworkPlanner";
import NetworkTechComparator from "@/components/NetworkTechComparator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Mejora tu WiFi, Routers, Sistemas Mesh y Red en Casa`,
  description:
    "Guía práctica en español para optimizar tu conexión doméstica: planificador interactivo según m², plantas y muros, comparativas reales de routers WiFi 6/7, Mesh, PLC, switches y cables Ethernet.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "WiFi 7 (802.11be): MLO + 320 MHz en 6 GHz + Puertos 2.5 Gbps",
  "Hormigón Armado atenúa -18 a -25 dB: usa Backhaul Cableado, MoCA 2.5 o PLC G.hn",
  "Repetidor tradicional reduce ~50% el ancho de banda · Mesh Tri-Banda mantiene velocidad",
  "Cable Ethernet: exige siempre 100% Cobre Puro (evita aluminio CCA barato)",
  "Smart TV por cable suele limitar a 100 Mbps · WiFi 5 GHz o adaptador USB rinde más",
  "IPTV / Decodificador TV: exige switch con IGMP Snooping (ej. TL-SG108E)",
];

const TICKER_ROW_2 = [
  "TP-Link Archer AX55 · BE550 · Deco X50 · Deco BE65 · RE700X · TL-SG108",
  "ASUS RT-AX86U Pro · RT-BE88U · ZenWiFi XT8 · TUF Gaming AX3000 V2",
  "Ubiquiti UniFi U6 Pro · U7 Pro · Cloud Gateway Ultra · TP-Link Omada EAP650",
  "Amazon eero 6+ · Netgear Orbi 770 · FRITZ!Box 7590 AX · GL.iNet Beryl AX",
  "Xiaomi AX3000T · Huawei WiFi AX3 · Mercusys Halo H80X · UGREEN · Cable Matters",
  "Amazon.es (España: charlielingan-21) y Amazon.com (USA/Latam: charlielingan-20)",
];

const COMMON_MISTAKES = [
  {
    pair: "Enchufar el repetidor WiFi dentro de la habitación sin cobertura",
    verdict: "ERROR CLÁSICO",
    reason:
      "Un repetidor solo amplifica lo que recibe: si lo colocas donde ya llega 1 barra (-82 dBm), repetirá una señal lenta e inestable. Ubícalo a medio camino (-55 a -62 dBm).",
  },
  {
    pair: "Conectar un PLC Powerline en una regleta con filtro de sobretensión",
    verdict: "PÉRDIDA 70–90%",
    reason:
      "Los filtros eléctricos bloquean las frecuencias de datos HomePlug/G.hn. Enchufa siempre los PLC directo a pared (elige modelos con enchufe pass-through integrado).",
  },
  {
    pair: "Comprar cables Ethernet 'Cat 8' muy baratos fabricados en aluminio CCA",
    verdict: "EVITAR SIEMPRE",
    reason:
      "El aluminio bañado en cobre (CCA) se oxida, falla con PoE y pierde velocidad a distancia. Un cable Cat 6 o Cat 6A de 100% cobre puro supera a cualquier Cat 8 falso.",
  },
  {
    pair: "Dejar el router de la operadora y el sistema Mesh ambos en modo Router",
    verdict: "DOBLE NAT",
    reason:
      "Provoca NAT estricta en consolas, cortes en VPN y conflictos de puertos. Pon el router de la compañía en modo Bridge o el Mesh en modo Punto de Acceso.",
  },
  {
    pair: "Usar un switch barato sin IGMP Snooping teniendo decodificador de TV IPTV",
    verdict: "SATURA EL WIFI",
    reason:
      "Sin IGMP Snooping el tráfico multicast de la TV inunda todos los puertos y congela el WiFi de toda la vivienda. Usa un switch Smart como el TP-Link TL-SG108E.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cuándo conviene un Sistema WiFi Mesh frente a un repetidor WiFi tradicional?",
    a: "Un repetidor económico sirve únicamente para reforzar una sola estancia cercana. Si tu vivienda supera los 95–100 m², tiene 2 o 3 plantas o trabajas con videollamadas moviéndote por la casa, un sistema WiFi Mesh crea una única red con roaming automático (802.11k/v/r) sin cortes ni caídas bruscas de velocidad.",
  },
  {
    q: "¿Cómo puedo llevar internet rápido a otro piso si hay hormigón armado y no puedo tirar cable?",
    a: "Tienes tres opciones ordenadas por rendimiento real: 1) Si hay tomas de antena TV coaxial, un kit MoCA 2.5 ofrece hasta 2.5 Gbps reales y 3 ms de ping; 2) Un sistema Mesh híbrido con PLC G.hn integrado (como TP-Link Deco PX50) o un kit PLC AV1300 enchufado directo a pared; 3) Un sistema Mesh Tri-Banda WiFi 6E/7 colocando el nodo satélite en el hueco de la escalera.",
  },
  {
    q: "¿Qué cable Ethernet debo comprar hoy para fibra de 600 Mbps, 1 Gbps o 10 Gbps?",
    a: "Para latiguillos cortos y fibra de 1 Gbps, un cable Cat 6 de 100% cobre puro es más que suficiente. Si vas a entubar cable por pared para los próximos 15 años o planeas usar red local de 2.5G/10G y PoE+, elige Cat 6A de cobre sólido y evita siempre cables de aluminio CCA.",
  },
  {
    q: "¿Por qué los botones de Amazon abren Amazon.es o Amazon.com automáticamente?",
    a: "Detectamos tu región de forma local para mostrarte la tienda con mejor envío y garantía: España y Europa enlazan a Amazon.es (tag charlielingan-21) y Estados Unidos/Latinoamérica enlazan a Amazon.com (tag charlielingan-20). Puedes alternar entre ambas tiendas con un clic junto a cada botón.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const featuredAmazon = [
    FEATURED_AMAZON_CATALOG["routers-wifi"][0],
    FEATURED_AMAZON_CATALOG["sistemas-mesh"][0],
    FEATURED_AMAZON_CATALOG["repetidores-plc"][0],
    FEATURED_AMAZON_CATALOG["switches-red-local"][0],
  ];

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Guía en español sobre redes domésticas, routers WiFi 6/7, sistemas Mesh, repetidores, PLC Powerline, puntos de acceso PoE, switches y cableado Ethernet.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. HERO RF 60FPS */}
      <SignalHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-slate-200 bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-slate-900"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#0ea5e9]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.11em] text-[#0284c7]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE HOME CONNECTIVITY PLANNER */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <HomeNetworkPlanner />
      </section>

      {/* 4. MANDATORY FEATURED PHOTO GALLERY (ONLY THE 20 requiresImage: true .webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section className="border-y border-slate-200 bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Rankings y Análisis Destacados en Amazon</span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  Comparativas principales de routers, Mesh, PLC y redes
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Selección visual de nuestras {photoComparisons.length} comparativas y análisis
                  técnicos estrella para acertar con tu compra de red doméstica sin tirar dinero.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-display text-xs font-bold text-slate-900 hover:border-[#0ea5e9]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="tech-card spot flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="inline-flex rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-900">
                        {art.transactionalSubtype
                          ? SUBTYPE_LABELS[art.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2 font-display text-sm font-extrabold leading-snug text-slate-900">
                        <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                          {art.title}
                        </Link>
                      </h3>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px]">
                      <span className="font-mono text-slate-400">{art.readTime}</span>
                      <Link
                        href={`/${art.slug}/`}
                        className="font-display font-bold text-[#0284c7] hover:underline"
                      >
                        Analizar →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. INTERACTIVE TECH COMPARATOR */}
      <section className="wrap py-14 sm:py-18" data-reveal>
        <NetworkTechComparator />
      </section>

      {/* 6. 8 THEMATIC SILO HUBS */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-18" data-reveal>
        <div className="wrap">
          <span className="eyebrow">Arquitectura por Especialidad</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explora los 8 Hubs de Conectividad Doméstica
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Cada categoría agrupa análisis de modelos concretos, comparativas de marca, rankings
            calidad-precio y tutoriales paso a paso sin relleno.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => {
              const count = clusterCounts.get(c.id) || 0;
              return (
                <Link
                  key={c.id}
                  href={`/guias/${c.id}/`}
                  className="tech-card spot flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{c.icon}</span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                        {count} activas
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-extrabold text-slate-900">
                      {c.shortName}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{c.tagline}</p>
                  </div>
                  <span className="mt-4 inline-block font-display text-xs font-bold text-[#0284c7]">
                    Entrar al Hub →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. COMMON HOME WIFI MISTAKES TABLE */}
      <section className="wrap py-14 sm:py-18" data-reveal>
        <span className="eyebrow">Evita Tirar Dinero en Equipos Incompatibles</span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
          5 errores que arruinan la velocidad de tu red en casa
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#061325] text-xs uppercase tracking-wider text-[#38bdf8]">
              <tr>
                <th className="px-5 py-3.5 font-mono">Práctica habitual</th>
                <th className="px-5 py-3.5 font-mono">Impacto real</th>
                <th className="px-5 py-3.5 font-mono">Solución técnica correcta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMMON_MISTAKES.map((m) => (
                <tr key={m.pair}>
                  <td className="px-5 py-4 font-semibold text-slate-900">{m.pair}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className="rounded-full bg-rose-100 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-800">
                      {m.verdict}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-700">{m.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. FEATURED AMAZON BESTSELLERS */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-18" data-reveal>
        <div className="wrap">
          <span className="eyebrow">Equipos Verificados en Amazon.es y Amazon.com</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            Superventas más fiables para mejorar tu conexión hoy
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featuredAmazon.map((p) => (
              <AmazonProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. FEATURED TECHNICAL TROUBLESHOOTING GUIDES */}
      {featuredInfo.length > 0 && (
        <section className="wrap py-14 sm:py-18" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Diagnóstico, Configuración y Optimización</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                Guías técnicas esenciales sin relleno
              </h2>
            </div>
            <Link
              href="/buscador/"
              className="font-display text-xs font-extrabold text-[#0284c7] hover:underline"
            >
              Buscar cualquier tema →
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInfo.map((art) => (
              <article key={art.slug} className="tech-card flex flex-col justify-between p-5">
                <div>
                  <span className="rounded bg-sky-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-900">
                    Guía Técnica · {art.readTime}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-extrabold text-slate-900">
                    <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {art.metaDescription}
                  </p>
                </div>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 inline-block font-display text-xs font-bold text-[#0284c7] hover:underline"
                >
                  Leer guía paso a paso →
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 10. HOME FAQS */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-18" data-reveal>
        <div className="wrap max-w-4xl">
          <span className="eyebrow">Dudas Frecuentes</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            Preguntas habituales sobre redes domésticas y WiFi
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 open:border-[#0ea5e9] open:bg-white"
              >
                <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900 flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="font-mono text-lg text-[#0ea5e9] group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
