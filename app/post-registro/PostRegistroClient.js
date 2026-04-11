"use client";

import { useSearchParams } from "next/navigation";
import RaceWelcome from "@/components/post-registro/RaceWelcome";

function safeDecodeName(raw) {
  if (!raw) return "";
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

export default function PostRegistroClient() {
  const params = useSearchParams();
  const name = safeDecodeName(params.get("name") ?? "");

  return <RaceWelcome participantName={name} />;
}
