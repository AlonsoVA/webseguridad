import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050d18] text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-center text-sm sm:text-left">
            <span className="font-[family-name:var(--font-bebas)] text-lg uppercase tracking-wide text-white">
              Carrera Urbana 2026
            </span>
            <span className="mt-1 block text-slate-500">
              Kit 18 abr · Carrera 19 abr · Proyecto académico WebSeguridad
            </span>
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/register" className="text-[#ff6b35] hover:underline">
              Inscripción
            </Link>
            <Link href="/login" className="hover:text-white">
              Acceso corredores
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
