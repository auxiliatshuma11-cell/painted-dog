"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { role: true },
  });
  if (!user || user.role !== "ADMIN") redirect("/dashboard");
}

export async function createNewsUpdate(formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const href = String(formData.get("href") ?? "").trim();

  if (!title || !text || !image || !href) {
    throw new Error("Title, text, image, and link are required.");
  }

  await prisma.newsUpdate.create({ data: { title, text, image, href } });
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteNewsUpdate(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Update ID is required.");

  await prisma.newsUpdate.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin");
}
