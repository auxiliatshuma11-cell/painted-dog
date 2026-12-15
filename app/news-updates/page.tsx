import Image from "next/image";
import PublicPageHeader from "@/components/PublicPageHeader";
import { annualReportUrl, updates } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function NewsUpdatesPage() {
  const published = await prisma.newsUpdate.findMany({
    orderBy: { createdAt: "desc" },
  });
  const news = published.length > 0
    ? published.map(({ id, title, text, image, href, createdAt }) => ({
        id,
        title,
        text,
        image,
        href,
        date: createdAt.toLocaleDateString("en-ZW", { day: "2-digit", month: "short", year: "numeric" }),
      }))
    : updates.map((item, index) => ({
        id: `update-${index}`,
        ...item,
        date: ["31 Mar 2026", "01 Dec 2025", "30 Nov 2025", "27 Nov 2025", "02 Dec 2025", "2026"][index],
      }));

  return (
    <PublicPageHeader
      eyebrow="Stories from the field"
      title="News Updates"
      description="Painted Dog Conservation 31/03/2026"
      image="/African Wild Dogs on a Sunlit Mound.png"
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <a
            href={annualReportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid overflow-hidden rounded-[2rem] border border-stone-200 bg-bush text-white shadow-[0_24px_70px_rgba(23,17,15,.12)] md:grid-cols-[1fr_1.25fr]"
          >
            <div className="relative min-h-72 md:min-h-[420px]">
              <Image
                src="/African Wild Dogs on a Sunlit Mound.png"
                alt="PDC 2025 Annual Report"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="photo-crop object-[50%_42%] transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Painted Dog Conservation · 31/03/2026</p>
              <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">PDC 2025 Annual Report</h2>
              <p className="mt-5 max-w-xl leading-8 text-white/70">
                Decisive action, intensive field operations, and measurable conservation outcomes defined 2025. Central to the year was the protection of the Umkhonto Pack.
              </p>
              <span className="mt-7 text-sm font-bold text-ember">Read More →</span>
            </div>
          </a>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(23,17,15,.12)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="photo-crop object-[50%_38%] transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-ember">{item.date}</p>
                  <h2 className="mt-3 text-xl font-bold leading-tight">{item.title}</h2>
                  <p className="mt-3 line-clamp-4 text-sm leading-7 text-stone-600">{item.text}</p>
                  <span className="mt-5 inline-block text-sm font-bold text-savanna">Read More →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
