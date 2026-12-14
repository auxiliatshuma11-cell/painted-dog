import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { adminLogin } from "@/app/actions/auth";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session?.role === "ADMIN") redirect("/admin");
  if (session) redirect("/dashboard");

  return (
    <AuthForm
      mode="login"
      action={adminLogin}
      title="Admin sign in"
      subtitle="Access the protected content dashboard."
    />
  );
}
