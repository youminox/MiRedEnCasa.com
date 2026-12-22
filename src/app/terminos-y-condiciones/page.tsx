import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description:
    "Condiciones generales de acceso, uso de herramientas interactivas, propiedad intelectual y exención de responsabilidad de MiRedEnCasa.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <span className="eyebrow">Marco Legal</span>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Términos y Condiciones — {SITE_DOMAIN}
      </h1>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>1. Titularidad y aceptación:</strong> El acceso y uso del sitio web{" "}
          <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado
          en {LEGAL_OWNER.city}, correo electrónico {LEGAL_OWNER.email}), implica la aceptación plena
          de los presentes Términos y Condiciones.
        </p>
        <p>
          <strong>2. Carácter informativo de las guías y del Planificador:</strong> Todos los
          artículos, tablas comparativas, recomendaciones del Planificador Interactivo por metros
          cuadrados y respuestas del Chat Técnico IA tienen carácter estrictamente informativo y
          orientativo. El rendimiento final de una red WiFi o PLC depende de variables físicas únicas
          de cada inmueble (interferencias vecinales, estado del cableado eléctrico, normativa de la
          operadora, firmware y materiales estructurales).
        </p>
        <p>
          <strong>3. Compras en plataformas de terceros:</strong> {SITE_DOMAIN} no vende hardware
          directamente ni gestiona envíos o devoluciones. Todas las transacciones realizadas tras
          pulsar un enlace de afiliado se efectúan exclusivamente en Amazon.es o Amazon.com bajo sus
          condiciones de venta y garantía.
        </p>
        <p>
          <strong>4. Propiedad intelectual:</strong> Los textos originales, diseños, código fuente y
          herramientas de {SITE_DOMAIN} son propiedad de {LEGAL_OWNER.name}. Las marcas comerciales
          mencionadas (TP-Link, ASUS, Netgear, Xiaomi, Huawei, Ubiquiti, Amazon eero, AVM FRITZ!,
          UGREEN, Cable Matters y demás fabricantes) pertenecen a sus respectivos propietarios y se
          citan únicamente con fines informativos y comparativos.
        </p>
      </div>

      <AmazonProductCard product={FEATURED_AMAZON_CATALOG["cables-herramientas-red"][0]} compact />
    </div>
  );
}
