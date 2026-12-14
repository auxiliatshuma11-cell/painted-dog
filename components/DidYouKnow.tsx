import { didYouKnow } from "@/lib/content";

export default function DidYouKnow() {
  return (
    <section className="overflow-hidden bg-bush py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 border-y border-white/15 py-10 md:grid-cols-[220px_1fr] md:py-14">
          <h2 className="text-sm font-bold uppercase tracking-[0.28em] text-ember">Did you know?</h2>
          <p className="text-2xl font-semibold leading-snug sm:text-4xl">{didYouKnow}</p>
        </div>
      </div>
    </section>
  );
}
