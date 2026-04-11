"use client";

import { useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "@/hooks/useForm";
import { validateRegisterFields } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";

const initialValues = {
  name: "",
  email: "",
  celular: "",
  password: "",
};

function validate(values) {
  const { errors } = validateRegisterFields(values);
  return errors;
}

export default function RegisterForm() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      const q = user.name
        ? `?name=${encodeURIComponent(user.name)}`
        : "";
      router.replace(`/post-registro${q}`);
    }
  }, [loading, user, router]);

  const {
    values,
    errors,
    touched,
    isSubmitting,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
    applyServerFieldErrors,
  } = useForm(initialValues, validate);

  const onSubmit = useCallback(
    async (v) => {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name,
          email: v.email,
          celular: v.celular,
          password: v.password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields && typeof data.fields === "object") {
          applyServerFieldErrors(data.fields);
        }
        throw new Error(data.error || "No se pudo completar el registro.");
      }
      const emailQ = encodeURIComponent(v.email.trim().toLowerCase());
      router.push(`/login?email=${emailQ}`);
    },
    [applyServerFieldErrors, router]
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
    <Card className="max-w-md w-full mx-auto border-zinc-200/80 shadow-lg shadow-zinc-900/5">
      <p className="text-xs font-bold uppercase tracking-wider text-[#ff6b35]">
        Carrera Urbana 2026
      </p>
      <h1 className="mt-2 text-xl font-semibold text-zinc-900">
        Inscripción de corredor
      </h1>
      <p className="mt-1 text-sm text-zinc-500">
        Después del registro irás al inicio de sesión con tu correo ya
        cargado. Ahí podrás entrar y ver la info de kit y carrera.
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
          <Label htmlFor="name">Nombre completo</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
            touched={touched.name}
            placeholder="María García"
          />
        </div>

        <div>
          <Label htmlFor="email">Correo electrónico</Label>
          <Input
            id="email"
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
          <Label htmlFor="celular">Celular (10 dígitos)</Label>
          <Input
            id="celular"
            name="celular"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={values.celular}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.celular}
            touched={touched.celular}
            placeholder="5512345678"
          />
        </div>

        <div>
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            placeholder="Mín. 10 caracteres, número, especial, mayúsc. y minúsc."
          />
        </div>

        <Button
          type="submit"
          className="w-full"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Registrarme
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-zinc-900 underline">
          Inicia sesión
        </Link>
      </p>
    </Card>
  );
}
