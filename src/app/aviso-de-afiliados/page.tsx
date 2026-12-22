import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description:
    "Información transparente sobre la participación de MiRedEnCasa.com en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.",
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <span className="eyebrow">Transparencia Comercial</span>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso de Afiliados de Amazon — {SITE_DOMAIN}
      </h1>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>{SITE_DOMAIN}</strong>, sitio web titularidad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.city} y con correo de
          contacto <strong>{LEGAL_OWNER.email}</strong>, participa en el Programa de Afiliados de
          Amazon EU (<code>amazon.es</code>) y Amazon Services LLC Associates Program (
          <code>amazon.com</code>), programas de publicidad para afiliados diseñados para ofrecer a
          los sitios web un modo de obtener comisiones por publicidad incluyendo enlaces hacia
          Amazon.es y Amazon.com.
        </p>
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 font-semibold text-slate-900">
          En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen
          los requisitos aplicables.
        </p>
        <p>
          Hacer clic en nuestros botones o enlaces hacia Amazon y realizar una compra{" "}
          <strong>no supone ningún coste adicional</strong> para el usuario; el precio final es
          exactamente el mismo que si accedieras directamente a Amazon. Todos los enlaces hacia
          Amazon llevan el atributo técnico <code>rel=&quot;nofollow sponsored&quot;</code> conforme
          a las directrices oficiales de Google Search Essentials.
        </p>
        <p>
          Los precios, disponibilidad, plazos de envío y condiciones de garantía mostrados en Amazon
          pueden cambiar en cualquier momento y son gestionados exclusivamente por Amazon o el
          vendedor correspondiente en la plataforma.
        </p>
      </div>

      <AmazonProductCard product={FEATURED_AMAZON_CATALOG["sistemas-mesh"][0]} compact />
    </div>
  );
}
