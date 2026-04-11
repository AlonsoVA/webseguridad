import Link from "next/link";
import { ArrowRight, MapPin, Timer } from "lucide-react";
import { formatKitPickupLine, formatRaceLine } from "@/lib/raceConfig";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#050d18] via-[#0c1929] to-[#0a1628] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(105deg, transparent 40%, rgba(255,107,53,0.12) 100%), radial-gradient(ellipse 80% 50% at 50% -20%, rgba(56,189,248,0.25), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[120%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ff6b35]/50 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#ff6b35]/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#ffb89a] ring-1 ring-[#ff6b35]/25">
              <Timer className="size-3.5" aria-hidden />
              Inscripciones abiertas
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-bebas)] text-5xl uppercase leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl">
              Corre la ciudad
              <span className="mt-1 block text-[#ff6b35]">19 de abril</span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
              Únete a la Carrera Urbana 2026: ruta pensada para corredores y
              familias. Regístrate en minutos y recibe en pantalla las fechas de
              kit y la cuenta regresiva al gran día.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className={`${btnPrimary} bg-[#ff6b35] text-[#0a1628] hover:bg-[#ff8555] focus-visible:outline-[#ff6b35]`}
              >
                Inscribirme ahora
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/login" className={btnGhost}>
                Ya estoy registrado
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#ff6b35]/20 to-cyan-500/10 blur-2xl" />
            <div className="relative space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Cronograma clave
              </p>
              <div className="flex gap-4 rounded-xl bg-[#0a1628]/80 p-4 ring-1 ring-white/10">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#ff6b35]/20 text-lg font-bold text-[#ff6b35]">
                  18
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Recogida de kit
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {formatKitPickupLine()}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 rounded-xl bg-[#0a1628]/80 p-4 ring-1 ring-emerald-500/20">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-lg font-bold text-emerald-300">
                  19
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Día de carrera
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {formatRaceLine()} · salida 7:00 hrs
                  </p>
                </div>
              </div>
              <p className="flex items-start gap-2 border-t border-white/10 pt-4 text-xs text-slate-500">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#ff6b35]" />
                Punto de kit y salida publicados en tu pantalla de
                confirmación al terminar el registro.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
