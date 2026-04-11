import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { validateLoginFields } from "@/lib/validation";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
} from "@/lib/authSession";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Cuerpo de la petición inválido." },
      { status: 400 }
    );
  }

  const { errors, values } = validateLoginFields({
    email: body?.email,
    password: body?.password,
  });

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Corrige los campos marcados.", fields: errors },
      { status: 400 }
    );
  }

  try {
    await connectDB();
  } catch {
    return NextResponse.json(
      { error: "No se pudo conectar a la base de datos." },
      { status: 503 }
    );
  }

  const user = await User.findOne({ email: values.email }).lean();

  if (!user) {
    return NextResponse.json(
      { error: "Credenciales incorrectas." },
      { status: 401 }
    );
  }

  const match = await bcrypt.compare(values.password, user.passwordHash);
  if (!match) {
    return NextResponse.json(
      { error: "Credenciales incorrectas." },
      { status: 401 }
    );
  }

  const publicUser = {
    id: String(user._id),
    name: user.name,
    email: user.email,
  };

  const token = await createSessionToken(publicUser);
  const res = NextResponse.json({
    ok: true,
    user: publicUser,
  });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
