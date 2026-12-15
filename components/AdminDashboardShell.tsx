import Link from "next/link";

type Props = {
  title: string;
  eyebrow: string;
  accountLabel: string;
  preview?: boolean;
  children: React.ReactNode;
};

export default function AdminDashboardShell({
  title,
  eyebrow,
  accountLabel,
  preview = false,
  children,
}: Props) {
  return (
    <main className="min-h-screen bg-[#f5f5f2] text-bush lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-white/10 bg-bush px-5 py-5 text-white lg:min-h-screen lg:border-r lg:border-b-0 lg:px-6 lg:py-8">
        <div className="flex items-center justify-between lg:block">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember text-sm font-black">PDC</span>
            <span>
              <span className="block text-sm font-black">Painted Dog</span>
              <span className="block text-xs text-white/50">Conservation</span>
            </span>
          </Link>
        </div>

        <nav aria-label="Admin navigation" className="mt-6 flex gap-2 overflow-x-auto lg:mt-10 lg:flex-col">
          <a href="#overview" className="whitespace-nowrap rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-white">
            Overview
          </a>
          <a href="#news" className="whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold text-white/65 hover:bg-white/5 hover:text-white">
            News updates
          </a>
          <a href="#messages" className="whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold text-white/65 hover:bg-white/5 hover:text-white">
            Messages
          </a>
        </nav>

        <div className="mt-6 hidden border-t border-white/10 pt-5 lg:block">
          {preview ? (
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ember">Preview mode</p>
          ) : (
            <p className="truncate text-xs text-white/55">{accountLabel}</p>
          )}
        </div>
      </aside>

      <div className="min-w-0">
        <header className="border-b border-stone-200 bg-white/90 px-5 py-5 backdrop-blur sm:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">{eyebrow}</p>
              <h1 className="mt-1 text-2xl font-black sm:text-3xl">{title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/" className="rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-bold text-bush hover:border-ember hover:text-ember">
                View website
              </Link>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">{children}</div>
      </div>
    </main>
  );
}
