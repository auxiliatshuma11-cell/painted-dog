import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { logout } from "@/app/actions/auth";

export const instant = false;

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/");

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) redirect("/");
  if (user.role === "ADMIN") redirect("/admin");

  return (
    <main className="min-h-screen bg-sand px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-stone-600 transition hover:text-ember">
            ← Home
          </Link>
          <form action={logout}>
            <button className="rounded-full bg-bush px-5 py-3 text-sm font-semibold text-white transition hover:bg-savanna">
              Log out
            </button>
          </form>
        </div>

        <header className="mt-10 rounded-[2rem] bg-bush px-7 py-10 text-white shadow-[0_24px_70px_rgba(23,17,15,.14)] sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Member dashboard</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Hello, {user.name} 👋</h1>
          <p className="mt-3 text-white/65">{user.email} · {user.role}</p>
        </header>

        <section className="mt-8 rounded-[2rem] border border-stone-200 bg-white p-7 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold">Welcome to the pack</h2>
          <p className="mt-3 max-w-2xl leading-7 text-stone-600">
            Thank you for joining Painted Dog Conservation. More member features are coming soon.
          </p>
        </section>
      </div>
    </main>
  );
}
