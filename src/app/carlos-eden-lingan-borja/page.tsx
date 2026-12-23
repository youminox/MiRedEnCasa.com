import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: {
    absolute: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  },
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), fundador, propietario legal y director editorial de MiRedEnCasa.com, portal independiente de redes domésticas, WiFi 6/7, Mesh y Ethernet.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
    description:
      "Información oficial sobre la titularidad, propósito técnico y dirección editorial de MiRedEnCasa.com.",
    siteName: SITE_DOMAIN,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${CANONICAL_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Fundador, Titular Legal y Director Editorial de ${SITE_DOMAIN}`,
      knowsAbout: [
        "Routers WiFi 6 y WiFi 7",
        "Sistemas WiFi Mesh para viviendas",
        "Adaptadores PLC Powerline y repetidores",
        "Switches Multi-Gigabit y cableado Ethernet Cat 6/6A",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Dark RF Stage Header (Layout Variant 2: Hero + Asymmetric Two-Column Split) */}
      <section className="rf-stage py-14 sm:py-18">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300">
            <Link href="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-emerald-300">Titularidad y Dirección Editorial</span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                Transparencia E-E-A-T · {SITE_DOMAIN}
              </span>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="text-[#38bdf8]">(Charlie Lingan)</span>
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Fundador, propietario legal y director editorial responsable de{" "}
                <strong className="text-white">miredencasa.com</strong>, la guía en español dedicada
                a optimizar la velocidad real, la cobertura inalámbrica y la estabilidad del internet
                en viviendas hispanohablantes.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                  Ficha de Titularidad Verificada
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Propietario</dt>
                    <dd className="font-semibold text-white text-right">CARLOS EDEN LINGAN BORJA</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Nombre público</dt>
                    <dd className="font-semibold text-sky-300 text-right">Charlie Lingan</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Dominio oficial</dt>
                    <dd className="font-mono text-xs text-emerald-300 text-right">miredencasa.com</dd>
                  </div>
                  <div className="flex justify-between gap-3 pt-0.5">
                    <dt className="text-slate-400">Correo oficial</dt>
                    <dd className="font-mono text-xs text-white text-right">
                      <a
                        href="mailto:info@charlielingan.com"
                        className="underline decoration-sky-400/60 underline-offset-4 hover:text-sky-300"
                      >
                        info@charlielingan.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Asymmetric Split (8 cols Editorial + 4 cols Trajectory & Contact Rail) */}
      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-8 space-y-8">
            <section className="tech-card p-6 sm:p-8 space-y-4">
              <span className="eyebrow">Propósito Técnico de la Guía</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Por qué nació MiRedEnCasa.com para resolver redes WiFi, Mesh y Ethernet en casa
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Contratar fibra óptica de 600 Mbps o 1 Gbps y sufrir cortes en una videollamada del
                dormitorio o latencia inestable en la consola es un problema diario en viviendas de
                ladrillo y hormigón armado. MiRedEnCasa.com se creó precisamente para traducir la
                ingeniería de redes domésticas a decisiones claras, sin tecnicismos vacíos ni
                promesas infladas de caja.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                A través de nuestro planificador interactivo por metros cuadrados y nuestras
                comparativas especializadas de routers neutros WiFi 6 y WiFi 7, sistemas Mesh
                tribanda, kits PLC Powerline, repetidores, switches 2.5G y cableado Ethernet Cat 6 y
                Cat 6A de cobre puro, ayudamos a cada lector a elegir la arquitectura adecuada a su
                plano real, evitando compras duplicadas y ahorrando tiempo y presupuesto desde el
                primer día.
              </p>
              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#0284c7]">Diagnóstico</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Cálculo por m², número de plantas y materiales de muro antes de comprar equipo.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#10b981]">Rigor técnico</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Revisión de puertos reales, backhaul cableado, chipsets y soporte de seguridad.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#d97706]">Ahorro práctico</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Diferenciamos cuándo basta un router neutro y cuándo conviene malla o cableado.
                  </p>
                </div>
              </div>
            </section>

            <section className="tech-card p-6 sm:p-8 space-y-4">
              <span className="eyebrow">Identidad y Cumplimiento Editorial</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Titularidad legal y dirección editorial de MiRedEnCasa.com bajo criterios E-E-A-T
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Para ofrecer transparencia total a lectores, marcas y evaluadores de calidad,
                declaramos expresamente que <strong>miredencasa.com</strong> es propiedad de{" "}
                <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, quien
                ejerce como fundador, propietario legal y director editorial responsable de la línea
                técnica, las actualizaciones y los estándares de verificación del portal.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                La estructura informativa, la identificación del titular y la divulgación comercial
                de este sitio web se mantienen alineadas con las políticas de{" "}
                <strong>Google AdSense</strong>, el{" "}
                <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates Operating
                Agreement) y las directrices <strong>E-E-A-T</strong> (Experiencia, Conocimiento,
                Autoridad y Confianza) de Google. Las recomendaciones de hardware mantienen plena
                independencia editorial respecto a cualquier fabricante o tienda.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0ea5e9] hover:text-[#0284c7]"
                >
                  Metodología Editorial
                </Link>
                <Link
                  href="/aviso-de-afiliados/"
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0ea5e9] hover:text-[#0284c7]"
                >
                  Aviso de Afiliados Amazon
                </Link>
                <Link
                  href="/aviso-legal/"
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0ea5e9] hover:text-[#0284c7]"
                >
                  Aviso Legal
                </Link>
                <Link
                  href="/politica-de-privacidad/"
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0ea5e9] hover:text-[#0284c7]"
                >
                  Política de Privacidad
                </Link>
              </div>
            </section>

            {/* Single Contextual Dofollow Reference Block */}
            <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/50 p-6 sm:p-8 space-y-4">
              <span className="eyebrow">Perfil Oficial del Fundador</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Más allá de las guías WiFi de MiRedEnCasa.com: el espacio personal del creador
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Además de coordinar el planificador doméstico y los análisis de conectividad en
                MiRedEnCasa.com, el titular comparte su trayectoria emprendedora, proyectos digitales
                en marcha y artículos de negocio directamente en la página personal de{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-[#0284c7] underline decoration-[#0ea5e9]/60 underline-offset-4 transition-colors hover:text-[#061325]"
                >
                  Charlie Lingan
                </a>
                , donde centraliza su portafolio editorial y corporativo.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/planificador/" className="btn btn-cyan text-sm">
                  Abrir Planificador WiFi por m²
                </Link>
                <Link
                  href="/guias/"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 font-display text-sm font-bold text-slate-800 transition-colors hover:border-[#0ea5e9] hover:text-[#0284c7]"
                >
                  Explorar Guías de Red
                </Link>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar Rail: Business Trajectory & Official Contact */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Business Trajectory Credential Card (ZERO external links to You Minox, Venzzio, Proflimsa) */}
            <section className="rounded-2xl border border-slate-800 bg-[#061325] p-6 text-slate-200 shadow-lg space-y-5">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  Credenciales Empresariales
                </span>
                <h2 className="mt-2 font-display text-xl font-extrabold text-white">
                  Trayectoria empresarial de Charlie Lingan detrás de MiRedEnCasa.com
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Como emprendedor digital y constructor de marcas consolidadas, Carlos Eden Lingan
                  Borja traslada a MiRedEnCasa.com la disciplina operativa, analítica y orientada al
                  cliente desarrollada en sus distintas iniciativas empresariales:
                </p>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-white">You Minox</span>
                    <span className="rounded-full bg-sky-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-sky-300">
                      Marca consolidada
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Experiencia en posicionamiento de marca especializada, comercio electrónico y
                    atención enfocada en la satisfacción medible del comprador.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-white">Venzzio</span>
                    <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-emerald-300">
                      Desarrollo comercial
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Construcción de propuesta de valor propia, diseño de producto y estrategia
                    digital de largo plazo respaldada por datos reales.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-white">Proflimsa</span>
                    <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">
                      Operación y gestión
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Visión empresarial orientada a estándares de calidad, procesos confiables y
                    soluciones prácticas para necesidades cotidianas.
                  </p>
                </div>
              </div>
            </section>

            {/* Direct Official Contact Card */}
            <section className="tech-card p-6 space-y-4">
              <span className="eyebrow">Canal Directo</span>
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Contacto directo para lectores y consultas de MiRedEnCasa.com
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Si detectas una especificación desactualizada en algún router o sistema Mesh, deseas
                proponer una comparativa de hardware o tienes una consulta comercial o editorial
                relacionada con MiRedEnCasa.com, puedes escribir directamente al buzón oficial del
                titular:
              </p>
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Correo electrónico oficial
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-mono text-sm font-bold text-[#0284c7] underline decoration-[#0ea5e9]/60 underline-offset-4 hover:text-[#061325]"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-2 text-xs text-slate-600">
                  Atención de dudas técnicas, correcciones editoriales, avisos legales y propuestas
                  de colaboración.
                </p>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
