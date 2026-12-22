import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, tratamiento de datos, uso de cookies, Google AdSense y chat interactivo de MiRedEnCasa.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <span className="eyebrow">Protección de Datos</span>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Política de Privacidad — {SITE_DOMAIN}
      </h1>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>1. Responsable del sitio web:</strong> {SITE_DOMAIN} es propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.city}, con correo
          electrónico de contacto <strong>{LEGAL_OWNER.email}</strong>.
        </p>
        <p>
          <strong>2. Datos que recopilamos:</strong> Navegar por {SITE_DOMAIN} y usar el Planificador
          Interactivo de Conectividad no requiere registro ni solicita datos personales identificables.
          Guardamos únicamente en el almacenamiento local de tu navegador (<code>localStorage</code>)
          tu preferencia de tienda Amazon (España o USA/Latam) y un identificador anónimo de sesión
          si decides conversar con nuestro Chat Técnico IA.
        </p>
        <p>
          <strong>3. Chat online:</strong> Los mensajes enviados voluntariamente en el chat de
          soporte técnico se procesan para responder tus consultas sobre redes domésticas y se
          almacenan de forma segura en nuestra infraestructura de base de datos para mejorar la
          atención al usuario. Por favor, no introduzcas contraseñas de WiFi, claves bancarias ni
          datos sensibles en el chat.
        </p>
        <p>
          <strong>4. Publicidad y enlaces de terceros (Google AdSense y Amazon):</strong> Este sitio
          utiliza Google AdSense para mostrar anuncios y enlaces de afiliados hacia Amazon.es y
          Amazon.com. Estos terceros pueden utilizar cookies conforme a sus propias políticas de
          privacidad para medir rendimiento y mostrar anuncios relevantes. Puedes gestionar o
          desactivar cookies desde la configuración de tu navegador.
        </p>
        <p>
          <strong>5. Derechos del usuario:</strong> Puedes solicitar acceso, rectificación o
          eliminación de cualquier consulta enviada por correo electrónico escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>

      <AmazonProductCard product={FEATURED_AMAZON_CATALOG["switches-red-local"][0]} compact />
    </div>
  );
}
