import Image from "next/image";
import { donateUrl, heroImage, intro } from "@/lib/content";

export default async function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-bush">
      <Image src={heroImage} alt="African wild dogs" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/5" />
      <div className="absolute inset-0 [background:radial-gradient(circle_at_78%_35%,rgba(255,90,0,.16),transparent_24%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bush/70 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-28 text-white sm:px-8 lg:px-12">
        <div className="max-w-4xl border-l-4 border-ember pl-5 sm:pl-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-orange-200">Painted Dog Conservation</p>
          <h1 className="max-w-3xl text-4xl font-black leading-[.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">{intro.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-xl">{intro.subtitle}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
          <a
            href="/about"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-6 text-sm font-semibold backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-bush"
          >
            About Us
          </a>
          <a
            href={donateUrl}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-ember px-7 text-sm font-bold uppercase tracking-wide shadow-[0_12px_40px_rgba(255,90,0,.35)] transition hover:-translate-y-0.5 hover:bg-savanna"
          >
            Donate &amp; get involved
          </a>
          <a
            href="/about-painted-dogs"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-6 text-sm font-semibold backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-bush"
          >
            About the dogs
          </a>
        </div>
      </div>
    </section>
  );
}
