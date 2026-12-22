import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0284c7]">
        Error 404 · Ruta no encontrada
      </span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Esta guía o enlace no existe
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        Puedes volver a la portada, usar el Planificador Interactivo por m² o buscar tu modelo de
        router, Mesh o cable Ethernet en el catálogo.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-cyan">
          Ir a Inicio
        </Link>
        <Link
          href="/planificador/"
          className="rounded-full border border-slate-300 bg-white px-5 py-3 font-display text-sm font-bold text-slate-800 hover:border-[#0ea5e9]"
        >
          Planificador WiFi
        </Link>
      </div>
    </div>
  );
}
