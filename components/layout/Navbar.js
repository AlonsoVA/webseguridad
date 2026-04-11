"use client";

import Link from "next/link";
import { LogOut, Trophy, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Button from "@/components/ui/Button";

const guestLinks = [
  { href: "/#info", label: "La carrera" },
  { href: "/login", label: "Iniciar sesión" },
  { href: "/register", label: "Registrarse", cta: true },
];

export default function Navbar() {
  const { user, loading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a1628]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 text-white transition hover:text-[#ff6b35]"
        >
          <Trophy className="size-7 shrink-0 text-[#ff6b35]" aria-hidden />
          <span className="font-[family-name:var(--font-bebas)] truncate text-xl uppercase tracking-wide sm:text-2xl">
            Carrera Urbana
          </span>
        </Link>

        <nav
          className="flex shrink-0 items-center gap-1 sm:gap-2"
          aria-label="Principal"
        >
          {loading ? (
            <span className="h-9 w-20 animate-pulse rounded-lg bg-white/10" />
          ) : user ? (
            <>
              <Link
                href="/#info"
                className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white sm:inline"
              >
                La carrera
              </Link>
              <Link
                href="/post-registro"
                className="hidden max-w-[140px] items-center gap-2 truncate rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white sm:inline-flex"
              >
                <User className="size-4 shrink-0 text-[#ff6b35]" aria-hidden />
                <span className="truncate">{user.name || user.email}</span>
              </Link>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="flex max-w-[100px] items-center gap-1.5 truncate rounded-lg bg-white/5 px-2 py-1.5 text-xs text-slate-200 sm:hidden">
                  <User className="size-3.5 shrink-0 text-[#ff6b35]" />
                  <span className="truncate">{user.name?.split(" ")[0] || user.email}</span>
                </span>
                <Button
                  type="button"
                  variant="secondary"
                  className="border-white/20 bg-white/10 px-3 py-2 text-xs text-white hover:bg-white/15 sm:text-sm"
                  onClick={() => logout()}
                >
                  <LogOut className="size-4" aria-hidden />
                  <span className="hidden sm:inline">Salir</span>
                </Button>
              </div>
            </>
          ) : (
            guestLinks.map(({ href, label, cta }) => (
              <Link
                key={href}
                href={href}
                className={
                  cta
                    ? "rounded-lg bg-[#ff6b35] px-3 py-2 text-sm font-semibold text-[#0a1628] transition hover:bg-[#ff8555]"
                    : "rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                }
              >
                {label}
              </Link>
            ))
          )}
        </nav>
      </div>
    </header>
  );
}
