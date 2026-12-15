import Image from "next/image";
import PublicPageHeader from "@/components/PublicPageHeader";
import AboutSubnav from "@/components/AboutSubnav";
import { donateUrl } from "@/lib/content";

export const instant = false;

export default function ConservationProgramsPage() {
  return (
    <PublicPageHeader
      eyebrow="About us"
      title="Our conservation programs"
      description="Around a century ago, there were roughly half a million painted dogs in Africa. Today the species has been decimated."
      image="/pdc-team-images/conservation-programs-header.jpg"
      subnav={<AboutSubnav active="/our-conservation-programs" />}
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="max-w-4xl text-lg leading-8 text-stone-700">
            We have worked to protect the local painted dog population here in Zimbabwe for over two decades. There are a few key ways in which we conserve and protect the species.
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/pdc-team-images/anti-poaching-team.jpg"
                  alt="PDC anti-poaching team"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="photo-crop object-[50%_42%]"
                />
              </div>
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Direct protection</p>
                <h2 className="mt-3 text-3xl font-black">Anti-poaching units</h2>
                <p className="mt-5 leading-8 text-stone-600">
                  Snares used for poaching are one of the key threats facing painted dogs. We employ highly trained male and female scouts who work closely with Zimbabwe Parks &amp; Wildlife Management Authority and the Forestry Commission.
                </p>
                <p className="mt-5 border-l-4 border-ember pl-5 font-bold leading-7 text-bush">
                  Since 2001, we have collected more than 30,000 snares—enough to kill roughly 3,000 animals.
                </p>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/pdc-team-images/rehabilitation-facility.jpg"
                  alt="Peter and Geshem at the PDC rehabilitation facility"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="photo-crop object-[50%_38%]"
                />
              </div>
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Rescue &amp; recovery</p>
                <h2 className="mt-3 text-3xl font-black">Rehabilitation facility</h2>
                <p className="mt-5 leading-8 text-stone-600">
                  Opened in 2002, our facility has eight enclosures plus a veterinary clinic. We house and care for injured, sick or orphaned painted dogs until they recover enough to rejoin their families in the wild.
                </p>
                <blockquote className="mt-5 rounded-2xl bg-sand p-5 text-sm font-bold leading-7">
                  “Our ethos is to reduce the painted dogs’ suffering as far as possible.”
                  <footer className="mt-2 text-xs text-stone-500">— Peter Blinston</footer>
                </blockquote>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] bg-bush text-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/pdc-team-images/pack-monitoring.jpg"
                  alt="PDC tracking and monitoring work"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="photo-crop object-[50%_40%]"
                />
              </div>
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Science &amp; monitoring</p>
                <h2 className="mt-3 text-3xl font-black">Pack monitoring</h2>
                <p className="mt-5 leading-8 text-white/70">
                  We monitor painted dog packs using radio collars to track behaviour and hunting patterns, identify causes of injury or death, and protect packs in unsafe areas.
                </p>
                <p className="mt-5 border-t border-white/10 pt-5 leading-8 text-white/70">
                  Blood, faeces and tissue samples support DNA analysis and disease screening for future management plans.
                </p>
              </div>
            </article>
          </div>

          <aside className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ember p-7 text-white sm:p-9 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">Protect a pack</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">Every contribution strengthens conservation.</h2>
            </div>
            <a href={donateUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-white px-7 py-3 text-sm font-bold text-bush">Donate &amp; get involved →</a>
          </aside>
        </div>
      </section>
    </PublicPageHeader>
  );
}
