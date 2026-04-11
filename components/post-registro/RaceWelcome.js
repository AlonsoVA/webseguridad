"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, PartyPopper, Timer } from "lucide-react";
import {
  formatKitPickupLine,
  formatRaceLine,
  getRaceStartDate,
  KIT_PICKUP,
  RACE_DAY,
} from "@/lib/raceConfig";

function pad(n) {
  return String(n).padStart(2, "0");
}

function getRemaining(target) {
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { ended: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const s = Math.floor(diff / 1000);
  return {
    ended: false,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function RaceWelcome({ participantName }) {
  const raceStart = useMemo(() => getRaceStartDate().getTime(), []);
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = getRemaining(raceStart);

  const greeting = participantName
    ? `¡Listo, ${participantName}!`
    : "¡Ya estás inscrito!";

  return (
    <div className="relative mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div
        className="pointer-events-none absolute -left-20 top-20 size-72 rounded-full bg-[#ff6b35]/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 size-64 rounded-full bg-cyan-400/15 blur-3xl"
        aria-hidden
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#0a1628] p-8 text-white shadow-2xl shadow-black/40 sm:p-10">
        <div className="absolute right-0 top-0 size-40 translate-x-1/4 -translate-y-1/4 rounded-full border border-white/5 bg-white/5" />

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#ff6b35]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#ffb89a]">
            <PartyPopper className="size-3.5" aria-hidden />
            Registro confirmado
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl uppercase tracking-wide text-white sm:text-5xl">
            {greeting}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Aquí tienes lo esencial: cuándo recoger tu kit y cuánto falta para
            la salida. Llévalo en calendario.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-[#7dd3fc]">
                <Calendar className="size-5 shrink-0" aria-hidden />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Recogida de kit
                </span>
              </div>
              <p className="mt-3 text-lg font-semibold text-white">
                {formatKitPickupLine()}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Horario: {KIT_PICKUP.timeRange}
              </p>
              <p className="mt-3 flex items-start gap-2 text-sm text-slate-300">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#ff6b35]" />
                {KIT_PICKUP.place}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-emerald-300">
                <Timer className="size-5 shrink-0" aria-hidden />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Día de carrera
                </span>
              </div>
              <p className="mt-3 text-lg font-semibold text-white">
                {formatRaceLine()}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {RACE_DAY.label} · Salida {RACE_DAY.startTime}
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#ff6b35]/30 bg-[#ff6b35]/10 p-6">
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#ffc4a8]">
              Cuenta regresiva a la carrera
            </p>
            {remaining.ended ? (
              <p className="mt-4 text-center text-lg font-semibold text-white">
                ¡Es hoy o ya pasó la fecha del evento!
              </p>
            ) : (
              <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-4">
                {[
                  ["Días", remaining.days],
                  ["Horas", remaining.hours],
                  ["Min", remaining.minutes],
                  ["Seg", remaining.seconds],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-[#0a1628]/80 py-4 text-center ring-1 ring-white/10"
                  >
                    <div className="font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
                      {pad(value)}
                    </div>
                    <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
