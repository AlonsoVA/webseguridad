import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "session";

function getSecretKey() {
  const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "Define NEXTAUTH_SECRET en .env (mínimo 16 caracteres) para firmar la sesión."
    );
  }
  return new TextEncoder().encode(secret);
}

/**
 * @param {{ id: string, email: string, name: string }} user
 */
export async function createSessionToken(user) {
  return new SignJWT({
    email: user.email,
    name: user.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

/**
 * @param {string} token
 * @returns {Promise<{ id: string, email: string, name: string }>}
 */
export async function verifySessionToken(token) {
  const { payload } = await jwtVerify(token, getSecretKey());
  if (!payload.sub || typeof payload.email !== "string") {
    throw new Error("Token inválido");
  }
  return {
    id: String(payload.sub),
    email: payload.email,
    name: typeof payload.name === "string" ? payload.name : "",
  };
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}
