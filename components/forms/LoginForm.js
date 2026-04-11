"use client";

import { useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "@/hooks/useForm";
import { validateLoginFields } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";

const initialValues = {
  email: "",
  password: "",
};

function validate(values) {
  const { errors } = validateLoginFields(values);
  return errors;
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading, login } = useAuth();

  const {
    values,
    errors,
    touched,
    isSubmitting,
    formError,
    setField,
    handleChange,
    handleBlur,
    handleSubmit,
    applyServerFieldErrors,
  } = useForm(initialValues, validate);

  useEffect(() => {
    if (!loading && user) {
      const q = user.name
        ? `?name=${encodeURIComponent(user.name)}`
        : "";
      router.replace(`/post-registro${q}`);
    }
  }, [loading, user, router]);

  useEffect(() => {
    const raw = searchParams.get("email");
    if (!raw) return;
    try {
      setField("email", decodeURIComponent(raw).trim());
    } catch {
      setField("email", raw.trim());
    }
  }, [searchParams, setField]);

  const onSubmit = useCallback(
    async (v) => {
      try {
        const loggedIn = await login(v.email, v.password);
        const q = loggedIn?.name
          ? `?name=${encodeURIComponent(loggedIn.name)}`
          : "";
        router.push(`/post-registro${q}`);
      } catch (err) {
        if (err && typeof err === "object" && err.fields) {
          applyServerFieldErrors(err.fields);
        }
        throw err instanceof Error
          ? err
          : new Error("No se pudo iniciar sesión.");
      }
    },
    [login, router, applyServerFieldErrors]
  );

  if (loading || user) {
    return (
      <Card className="mx-auto w-full max-w-md border-zinc-200/80 shadow-lg shadow-zinc-900/5">
        <div className="h-8 animate-pulse rounded bg-zinc-100" />
        <div className="mt-4 h-10 animate-pulse rounded bg-zinc-100" />
      </Card>
    );
  }

  return (
    <Card className="mx-auto w-full max-w-md border-zinc-200/80 shadow-lg shadow-zinc-900/5">
      <p className="text-xs font-bold uppercase tracking-wider text-[#ff6b35]">
        Carrera Urbana 2026
      </p>
      <h1 className="mt-2 text-xl font-semibold text-zinc-900">
        Iniciar sesión
      </h1>
      <p className="mt-1 text-sm text-zinc-500">
        Correo y contraseña de tu inscripción.
      </p>

      <form
        className="mt-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(onSubmit);
        }}
        noValidate
      >
        {formError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            {formError}
          </p>
        )}

        <div>
          <Label htmlFor="login-email">Correo electrónico</Label>
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
            touched={touched.email}
            placeholder="tu@correo.com"
          />
        </div>

        <div>
          <Label htmlFor="login-password">Contraseña</Label>
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
          />
        </div>

        <Button
          type="submit"
          className="w-full"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Entrar
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        ¿No tienes cuenta?{" "}
        <Link
          href="/register"
          className="font-medium text-zinc-900 underline"
        >
          Regístrate
        </Link>
      </p>
    </Card>
  );
}
