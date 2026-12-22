import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce al equipo editorial de MiRedEnCasa.com y nuestra metodología técnica para investigar y comparar routers WiFi, sistemas Mesh, PLC, switches y cables Ethernet.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-8">
      <div>
        <span className="eyebrow">E-E-A-T · Transparencia y Criterio Técnico</span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Sobre Nosotros y Cómo Evaluamos los Equipos en {SITE_DOMAIN}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          <strong>{SITE_DOMAIN}</strong> es un proyecto editorial independiente en español propiedad
          de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.city} (contacto:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ). Nuestro objetivo es ayudar a familias, teletrabajadores y jugadores de España y
          Latinoamérica a conseguir una conexión doméstica rápida, estable y sin zonas muertas.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-slate-900">
          Cómo Investigamos y Evaluamos Cada Producto
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          En el mercado de redes abunda el marketing confuso (velocidades teóricas combinadas que
          nunca llegan a un móvil, cables &quot;Cat 8&quot; fabricados con aluminio CCA barato o
          repetidores que prometen cobertura milagrosa). En {SITE_DOMAIN} aplicamos 5 filtros
          técnicos estrictos antes de recomendar cualquier hardware de Amazon:
        </p>
        <ul className="space-y-2.5 text-sm text-slate-700">
          <li>
            <strong>1. Verificación de especificaciones reales de hardware:</strong> comprobamos
            chipsets (Broadcom, Qualcomm, MediaTek, Intel AX210/BE200, Realtek RTL8156BG), ancho de
            canal real (80/160/320 MHz), puertos físicos (Fast Ethernet 100M vs Gigabit vs 2.5GbE) y
            soporte de estándares 802.11k/v/r.
          </li>
          <li>
            <strong>2. Comportamiento frente a arquitectura hispana:</strong> las viviendas en
            España y Latinoamérica suelen construirse con ladrillo y hormigón armado, mucho más
            atenuantes que la madera o drywall norteamericano. Por eso diferenciamos cuándo basta un
            router neutro y cuándo es imprescindible backhaul Ethernet, MoCA 2.5 o PLC G.hn.
          </li>
          <li>
            <strong>3. Relación calidad-precio y disponibilidad real:</strong> analizamos modelos
            vigentes y con garantía en Amazon España (<code>amazon.es</code>) y Amazon USA/Latam (
            <code>amazon.com</code>), descartando equipos obsoletos sin parches de seguridad.
          </li>
          <li>
            <strong>4. Pros y contras honestos:</strong> ningún producto es perfecto; señalamos
            siempre limitaciones como suscripciones de pago opcionales, puertos escasos o calor.
          </li>
          <li>
            <strong>5. Independencia editorial:</strong> aunque financiamos el portal con el Programa
            de Afiliados de Amazon y Google AdSense, ninguna marca paga por alterar nuestros rankings.
          </li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/planificador/" className="btn btn-cyan">
          Probar el Planificador WiFi por m²
        </Link>
        <Link href="/aviso-legal/" className="rounded-full border border-slate-300 bg-white px-5 py-3 font-display text-sm font-bold text-slate-800 hover:border-[#0ea5e9]">
          Datos de contacto y Aviso Legal
        </Link>
      </div>

      <AmazonProductCard product={FEATURED_AMAZON_CATALOG["routers-wifi"][0]} compact />
    </div>
  );
}
