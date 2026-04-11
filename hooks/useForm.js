"use client";

import { useCallback, useMemo, useState } from "react";

/**
 * @template T
 * @param {T} initialValues
 * @param {(values: T) => Record<string, string>} validate - Devuelve objeto campo -> mensaje (solo errores)
 */
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setFormError("");
  }, []);

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setField(name, value);
    },
    [setField]
  );

  const handleBlur = useCallback(
    (e) => {
      const { name, value } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const nextValues = { ...values, [name]: value };
      const fieldErrors = validate(nextValues);
      if (fieldErrors[name]) {
        setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
      } else {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    },
    [validate, values]
  );

  const runValidation = useCallback(() => {
    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    const allTouched = Object.keys(values).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);
    return Object.keys(fieldErrors).length === 0;
  }, [validate, values]);

  const handleSubmit = useCallback(
    async (onValid) => {
      setFormError("");
      if (!runValidation()) return;
      setIsSubmitting(true);
      try {
        await onValid(values);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Ocurrió un error inesperado.";
        setFormError(message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [runValidation, values]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setFormError("");
    setIsSubmitting(false);
  }, [initialValues]);

  const applyServerFieldErrors = useCallback((fieldErrors) => {
    if (!fieldErrors || typeof fieldErrors !== "object") return;
    setErrors(fieldErrors);
    setTouched((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(fieldErrors)) {
        next[key] = true;
      }
      return next;
    });
  }, []);

  const meta = useMemo(
    () => ({ isSubmitting, formError }),
    [isSubmitting, formError]
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    formError,
    setField,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setFormError,
    applyServerFieldErrors,
    meta,
  };
}
