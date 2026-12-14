"use server";

import { prisma } from "@/lib/prisma";
import type { FormState } from "@/lib/types";

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || message.length < 5) {
    return { error: "Please fill in all fields." };
  }

  await prisma.contactMessage.create({ data: { name, email, message } });
  return { success: "Thank you! Your message has been sent." };
}
