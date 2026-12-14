import { donateUrl } from "@/lib/content";

export default function DonationCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ember px-5 py-16 text-white sm:px-8 sm:py-20">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[50px] border-white/10" />
      <div className="absolute bottom-0 left-1/4 h-32 w-32 -translate-x-1/2 translate-y-1/2 rounded-full bg-savanna/30" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/75">Painted Dog Conservation</p>
          <h2 className="mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            Saving the painted dog is our mission.
          </h2>
        </div>
        <a
          href={donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-white px-8 text-sm font-bold text-bush shadow-[0_18px_50px_rgba(23,17,15,.2)] transition hover:-translate-y-1 hover:bg-sand"
        >
          Donate &amp; get involved →
        </a>
      </div>
    </section>
  );
}
