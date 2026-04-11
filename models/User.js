import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    celular: {
      type: String,
      required: true,
      match: /^\d{10}$/,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "user",
  }
);

/** Evita recompilar el modelo en hot reload de Next.js */
export const User =
  mongoose.models.User || mongoose.model("User", userSchema);
