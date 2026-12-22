import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular legal de MiRedEnCasa.com y canales oficiales de contacto.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <span className="eyebrow">Identificación Legal y Contacto</span>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso Legal y Contacto — {SITE_DOMAIN}
      </h1>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          En cumplimiento de los principios de transparencia digital, se informa que el presente sitio
          web <strong>{SITE_DOMAIN}</strong> (<code>{SITE_URL}</code>) pertenece a:
        </p>
        <ul className="space-y-1.5 rounded-xl bg-slate-50 p-4 font-mono text-xs text-slate-800">
          <li>
            <strong>Titular:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.city}
          </li>
          <li>
            <strong>Correo electrónico:</strong> {LEGAL_OWNER.email}
          </li>
          <li>
            <strong>Dominio:</strong> {SITE_DOMAIN}
          </li>
        </ul>
        <p>
          Para consultas editoriales, correcciones técnicas sobre algún modelo de router o red,
          asuntos legales o solicitudes de privacidad, puedes escribir directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>

      <AmazonProductCard product={FEATURED_AMAZON_CATALOG["gaming-streaming-sai"][0]} compact />
    </div>
  );
}
