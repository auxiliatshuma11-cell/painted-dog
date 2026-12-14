import Image from "next/image";
import { updates, footer } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export default async function Updates() {
  const published = await prisma.newsUpdate.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
  });
  const visibleUpdates =
    published.length > 0
      ? published.map(({ title, text, image, href }) => ({ title, text, image, href }))
      : updates;

  return (
    <section className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Latest news</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Please follow us on social media</h2>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-4 text-savanna sm:gap-6">
          <a href={footer.facebook} className="font-semibold hover:underline">Facebook</a>
          <a href={footer.instagram} className="font-semibold hover:underline">Instagram</a>
          <a href={`mailto:${footer.email}`} className="font-semibold hover:underline">Email</a>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleUpdates.map((u) => (
            <a
              key={u.href}
              href={u.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative isolate overflow-hidden rounded-[1.75rem] border border-stone-200 bg-bush shadow-sm transition duration-300 hover:-translate-y-2 hover:border-ember/30 hover:shadow-[0_24px_60px_rgba(23,17,15,.12)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={u.image}
                  alt={u.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-5 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="mb-3 h-1 w-10 bg-ember transition-all duration-500 group-hover:w-16" />
                  <h3 className="text-lg font-bold leading-tight">{u.title}</h3>
                  <p className="mt-2 line-clamp-4 text-sm leading-6 text-white/85">{u.text}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
