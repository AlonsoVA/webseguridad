/**
 * Reglas de validación compartidas (cliente y API).
 * Los mensajes se muestran en la UI; la API devuelve los mismos criterios.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{10}$/;
const HAS_NUMBER = /\d/;
const HAS_UPPER = /[A-Z]/;
const HAS_LOWER = /[a-z]/;
const HAS_SPECIAL = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;

export function validateRegisterFields({ name, email, celular, password }) {
  const errors = {};

  const trimmedName = typeof name === "string" ? name.trim() : "";
  if (!trimmedName) {
    errors.name = "El nombre es obligatorio.";
  }

  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  if (!trimmedEmail) {
    errors.email = "El correo es obligatorio.";
  } else if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = "Introduce un correo electrónico válido.";
  }

  const phoneDigits =
    typeof celular === "string" ? celular.replace(/\D/g, "") : "";
  if (!phoneDigits) {
    errors.celular = "El celular es obligatorio.";
  } else if (!PHONE_RE.test(phoneDigits)) {
    errors.celular = "El celular debe tener exactamente 10 dígitos.";
  }

  const pwd = typeof password === "string" ? password : "";
  if (!pwd) {
    errors.password = "La contraseña es obligatoria.";
  } else {
    if (pwd.length < 10) {
      errors.password = "Mínimo 10 caracteres.";
    } else if (!HAS_NUMBER.test(pwd)) {
      errors.password = "Debe incluir al menos un número.";
    } else if (!HAS_SPECIAL.test(pwd)) {
      errors.password = "Debe incluir al menos un carácter especial.";
    } else if (!HAS_UPPER.test(pwd)) {
      errors.password = "Debe incluir al menos una mayúscula.";
    } else if (!HAS_LOWER.test(pwd)) {
      errors.password = "Debe incluir al menos una minúscula.";
    }
  }

  return {
    errors,
    values: {
      name: trimmedName,
      email: trimmedEmail.toLowerCase(),
      celular: phoneDigits,
      password: pwd,
    },
  };
}

export function validateLoginFields({ email, password }) {
  const errors = {};

  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  if (!trimmedEmail) {
    errors.email = "El correo es obligatorio.";
  } else if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = "Introduce un correo electrónico válido.";
  }

  const pwd = typeof password === "string" ? password : "";
  if (!pwd) {
    errors.password = "La contraseña es obligatoria.";
  }

  return {
    errors,
    values: {
      email: trimmedEmail.toLowerCase(),
      password: pwd,
    },
  };
}
