import { Suspense } from "react";
import PostRegistroClient from "./PostRegistroClient";

export const metadata = {
  title: "¡Inscripción lista! — Carrera Urbana 2026",
  description:
    "Fechas de recogida de kit y cuenta regresiva hasta el día de la carrera.",
};

export default function PostRegistroPage() {
  return (
    <div className="min-h-full bg-gradient-to-b from-slate-950 via-[#0a1628] to-slate-950">
      <Suspense
        fallback={
          <div className="flex min-h-[50vh] items-center justify-center text-slate-400">
            Cargando…
          </div>
        }
      >
        <PostRegistroClient />
      </Suspense>
    </div>
  );
}
