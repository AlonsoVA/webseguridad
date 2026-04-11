import mongoose from "mongoose";

/** Nombre de la base de datos (si el URI no incluye path, Mongoose usará esto). */
const DB_NAME = process.env.MONGODB_DB || "webseguridad";

let cached = globalThis.mongooseCache;

if (!cached) {
  cached = globalThis.mongooseCache = { conn: null, promise: null };
}

/**
 * Conexión reutilizable para Next.js (evita demasiadas conexiones en desarrollo).
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI no está definida. Añádela en .env.local o .env"
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = { dbName: DB_NAME };
    cached.promise = mongoose.connect(uri, opts);
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
