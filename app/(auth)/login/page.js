import { Suspense } from "react";
import LoginForm from "@/components/forms/LoginForm";

export const metadata = {
  title: "Entrar — Carrera Urbana 2026",
};

function LoginFallback() {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-lg shadow-zinc-900/5">
      <div className="h-6 w-40 animate-pulse rounded bg-zinc-100" />
      <div className="mt-6 h-10 animate-pulse rounded bg-zinc-100" />
      <div className="mt-4 h-10 animate-pulse rounded bg-zinc-100" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
