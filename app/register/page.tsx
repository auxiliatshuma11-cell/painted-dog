import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { register } from "@/app/actions/auth";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function RegisterPage() {
  const session = await getSession();
  if (session?.role === "ADMIN") redirect("/admin");
  if (session) redirect("/dashboard");
  return <AuthForm mode="register" action={register} />;
}
