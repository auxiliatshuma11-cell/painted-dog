import Image from "next/image";
import { gallery } from "@/lib/content";

export default function Gallery() {
  const slides = [...gallery, ...gallery];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">In the wild</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Gallery</h2>
          </div>
          <p className="hidden text-sm font-semibold text-stone-500 sm:block">Hover to pause</p>
        </div>
        <div className="gallery-marquee overflow-hidden pb-5" aria-label="Painted dog gallery">
          <div className="gallery-marquee-track flex w-max gap-4">
          {slides.map((g, index) => (
            <figure
              key={`${g.src}-${index}`}
              className="group relative w-[82vw] max-w-[520px] shrink-0 snap-center overflow-hidden rounded-[1.75rem] bg-stone-100 shadow-sm sm:w-[58vw] lg:w-[420px]"
            >
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-square">
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 58vw, 82vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/45 via-transparent to-transparent p-5">
                  <span className="text-sm font-bold text-white/90">
                    {String((index % gallery.length) + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </figure>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
