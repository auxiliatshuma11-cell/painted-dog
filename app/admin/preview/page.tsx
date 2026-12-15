import { redirect } from "next/navigation";
import AdminDashboardShell from "@/components/AdminDashboardShell";

export const instant = false;

export default function AdminPreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    redirect("/admin/login");
  }

  const updates = [
    { id: "preview-1", title: "Community conservation update", text: "Preview of a published news update.", createdAt: new Date() },
  ];
  const messages = [
    { id: "preview-message", name: "Website Visitor", email: "visitor@example.com", message: "Preview contact message.", createdAt: new Date() },
  ];

  return (
    <AdminDashboardShell
      title="Dashboard"
      eyebrow="Development preview"
      accountLabel="Preview administrator"
      preview
    >
      <section id="overview" className="grid gap-4 sm:grid-cols-3">
        {[
          ["News updates", "1", "Published stories"],
          ["Contact messages", "1", "Visitor enquiries"],
          ["Account status", "Preview", "No live mutations"],
        ].map(([label, value, detail]) => (
          <article key={label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-500">{label}</p>
            <p className="mt-3 text-3xl font-black text-bush">{value}</p>
            <p className="mt-1 text-sm text-stone-500">{detail}</p>
          </article>
        ))}
      </section>

      <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Preview mode — mutations and authentication are disabled.
      </p>

      <div id="news" className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
          <section className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold">Add news update</h2>
            <div className="mt-5 space-y-4">
              <input disabled placeholder="Update title" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-5 py-4" />
              <textarea disabled placeholder="Update summary" className="min-h-28 w-full resize-y rounded-2xl border border-stone-300 bg-stone-50 px-5 py-4" />
              <input disabled placeholder="Image URL" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-5 py-4" />
              <input disabled placeholder="Link URL" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-5 py-4" />
              <button disabled className="w-full rounded-full bg-ember/60 py-3 font-semibold text-white">
                Publish update
              </button>
            </div>
          </section>

          <section className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">News updates</h2>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-sm">{updates.length}</span>
            </div>
            <div className="mt-5 space-y-3">
              {updates.map((update) => (
                <article key={update.id} className="flex items-start gap-4 rounded-2xl border border-stone-200 p-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{update.title}</h3>
                    <p className="mt-1 text-sm text-stone-600">{update.text}</p>
                    <p className="mt-2 text-xs text-stone-400">{update.createdAt.toLocaleString()}</p>
                  </div>
                  <button disabled className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-400">
                    Delete
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section id="messages" className="mt-8 rounded-[2rem] border border-stone-200 bg-white p-7 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Contact messages</h2>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-sm">{messages.length}</span>
          </div>
          <div className="mt-5 space-y-3">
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
