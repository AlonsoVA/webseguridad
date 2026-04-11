import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { validateRegisterFields } from "@/lib/validation";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";

const SALT_ROUNDS = 12;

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

  const { errors, values } = validateRegisterFields({
    name: body?.name,
    email: body?.email,
    celular: body?.celular,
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

  const existing = await User.findOne({ email: values.email }).lean();
  if (existing) {
    return NextResponse.json(
      { error: "Este correo ya está registrado." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(values.password, SALT_ROUNDS);

  let doc;
  try {
    doc = await User.create({
      name: values.name,
      email: values.email,
      celular: values.celular,
      passwordHash,
    });
  } catch (e) {
    if (e?.code === 11000) {
      return NextResponse.json(
        { error: "Este correo ya está registrado." },
        { status: 409 }
      );
    }
    console.error(e);
    return NextResponse.json(
      { error: "No se pudo guardar el usuario." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Registro exitoso.",
      user: {
        id: String(doc._id),
        name: doc.name,
        email: doc.email,
      },
    },
    { status: 201 }
  );
}
