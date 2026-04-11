import { Medal, Package, Users } from "lucide-react";
import Card from "@/components/ui/Card";

const items = [
  {
    icon: Users,
    title: "Inscripción en línea",
    description:
      "Formulario claro con validación al instante. Tus datos quedan guardados de forma segura.",
    accent: "from-[#ff6b35]/20 to-transparent",
    iconBg: "bg-[#ff6b35]/20 text-[#ff6b35]",
  },
  {
    icon: Package,
    title: "Kit el sábado 18",
    description:
      "Recoge tu playera, número y chip un día antes. Evita filas el domingo de la carrera.",
    accent: "from-cyan-500/15 to-transparent",
    iconBg: "bg-cyan-500/15 text-cyan-300",
  },
  {
    icon: Medal,
    title: "Meta el domingo 19",
    description:
      "Salida 7:00 hrs. Distancias 5K y 10K. Celebra con medalla de finisher y zona de recuperación.",
    accent: "from-emerald-500/15 to-transparent",
    iconBg: "bg-emerald-500/15 text-emerald-300",
  },
];

export default function Features() {
  return (
    <section
      id="info"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-[family-name:var(--font-bebas)] text-3xl uppercase tracking-wide text-zinc-900 sm:text-4xl">
          Todo lo que incluye tu inscripción
        </h2>
        <p className="mt-3 text-zinc-600">
          Tres pilares: registro fácil, kit listo a tiempo y una carrera para
          recordar.
        </p>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, description, accent, iconBg }) => (
          <li key={title}>
            <Card className="group relative h-full overflow-hidden border-zinc-200/80 bg-white">
              <div
                className={`pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-gradient-to-br ${accent} opacity-80`}
                aria-hidden
              />
              <div className="relative">
                <div
                  className={`flex size-11 items-center justify-center rounded-xl ${iconBg}`}
                >
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {description}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
