import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#061325] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-xl font-extrabold text-white">
              MiRedEnCasa<span className="text-[#38bdf8]">.com</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Guía independiente en español para mejorar la velocidad, cobertura WiFi y estabilidad
              de tu red doméstica con análisis reales de routers, sistemas Mesh, PLC, switches y
              cableado Ethernet.
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-400">
              {LEGAL_OWNER.city} · {LEGAL_OWNER.email}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              Categorías Principales
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/guias/${c.id}/`} className="hover:text-white">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              Infraestructura & Red
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/guias/${c.id}/`} className="hover:text-white">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              Herramientas y Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/planificador/" className="text-sky-300 font-semibold hover:text-white">
                  Planificador WiFi por m²
                </Link>
              </li>
              <li>
                <Link href="/buscador/" className="hover:text-white">
                  Buscador de Guías
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="hover:text-white">
                  Aviso de Afiliados Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-sky-300 underline decoration-sky-400/50 underline-offset-4 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Todos los derechos reservados.
          </p>
          <p>
            En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
            cumplen los requisitos aplicables.
          </p>
        </div>
      </div>
    </footer>
  );
}
