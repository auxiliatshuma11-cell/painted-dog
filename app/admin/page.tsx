import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { logout } from "@/app/actions/auth";
import { createNewsUpdate, deleteNewsUpdate } from "@/app/actions/admin";
import AdminPreviewPage from "@/app/admin/preview/page";
import AdminDashboardShell from "@/components/AdminDashboardShell";

export const instant = false;

const field =
  "w-full rounded-2xl border border-stone-300 bg-white px-5 py-4 outline-none transition focus:border-ember focus:ring-4 focus:ring-ember/15";

export default async function AdminPage() {
  if (process.env.NODE_ENV === "development") {
    return <AdminPreviewPage />;
  }

  const session = await getSession();
  if (!session) redirect("/admin/login");

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  const [updates, messages] = await Promise.all([
    prisma.newsUpdate.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <AdminDashboardShell
      title="Dashboard"
      eyebrow="Protected area"
      accountLabel={user.email}
    >
      <section id="overview" className="grid gap-4 sm:grid-cols-3">
        {[
          ["News updates", String(updates.length), "Published stories"],
          ["Contact messages", String(messages.length), "Visitor enquiries"],
          ["Account", user.role, "Administrator access"],
        ].map(([label, value, detail]) => (
          <article key={label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-500">{label}</p>
            <p className="mt-3 text-3xl font-black text-bush">{value}</p>
            <p className="mt-1 text-sm text-stone-500">{detail}</p>
          </article>
        ))}
      </section>

      <div className="mt-8 flex justify-end">
        <form action={logout}>
          <button className="rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-bold text-bush hover:border-ember hover:text-ember">
            Log out
          </button>
        </form>
      </div>

      <div id="news" className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
          <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-xl font-bold">Add news update</h2>
            <form action={createNewsUpdate} className="mt-5 space-y-4">
              <input name="title" placeholder="Update title" className={field} required />
              <textarea
                name="text"
                placeholder="Update summary"
                className={`${field} min-h-28 resize-y`}
                required
              />
              <input name="image" placeholder="Image URL" className={field} required />
              <input name="href" type="url" placeholder="Link URL" className={field} required />
              <button className="w-full rounded-full bg-ember py-3 font-semibold text-white hover:bg-savanna">
                Publish update
              </button>
            </form>
          </section>

          <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">News updates</h2>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-sm">{updates.length}</span>
            </div>
            <div className="mt-5 space-y-3">
              {updates.length === 0 && <p className="text-stone-500">No updates have been published.</p>}
              {updates.map((update) => (
                <article key={update.id} className="flex items-start gap-4 rounded-2xl border border-stone-200 p-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{update.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-stone-600">{update.text}</p>
                    <p className="mt-2 text-xs text-stone-400">{update.createdAt.toLocaleString()}</p>
                  </div>
                  <form action={deleteNewsUpdate}>
                    <input type="hidden" name="id" value={update.id} />
                    <button className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">
                      Delete
                    </button>
                  </form>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section id="messages" className="mt-8 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Contact messages</h2>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-sm">{messages.length}</span>
          </div>
          <div className="mt-5 space-y-3">
            {messages.length === 0 && <p className="text-stone-500">No messages yet.</p>}
            {messages.map((message) => (
              <article key={message.id} className="rounded-2xl border border-stone-200 p-4">
                <p className="font-semibold">
                  {message.name} <span className="font-normal text-stone-500">· {message.email}</span>
                </p>
                <p className="mt-2 text-sm text-stone-700">{message.message}</p>
                <p className="mt-3 text-xs text-stone-400">{message.createdAt.toLocaleString()}</p>
              </article>
            ))}
          </div>
        </section>
    </AdminDashboardShell>
  );
}
