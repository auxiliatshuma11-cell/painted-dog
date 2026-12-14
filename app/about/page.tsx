import PublicPageHeader from "@/components/PublicPageHeader";
import { donateUrl } from "@/lib/content";
import AboutSubnav from "@/components/AboutSubnav";

export const instant = false;

export default function AboutPage() {
  return (
    <PublicPageHeader
      eyebrow="About Painted Dog Conservation"
      title="Protecting painted dogs and people"
      description="A non-profit-making organisation registered in Zimbabwe as Private Voluntary Organisation PVO 13/2005."
      image="https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978/1628158824685-P2AK14Y16UV9VRECTM3B/_ND57670.jpg"
      subnav={<AboutSubnav active="/about" />}
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr]">
            <article>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Our mission</p>
              <h2 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">Protect and increase the range and numbers of painted dogs.</h2>
              <div className="mt-8 space-y-6 text-base leading-8 text-stone-700 sm:text-lg">
                <p>We have put together a conservation model that will work in the long term and make a significant difference to the painted dog population in Zimbabwe.</p>
                <p>We employ more than 60 people from local villages to run our conservation programs and education and outreach programs.</p>
                <p>These efforts span everything from our Anti-Poaching Unit, which patrols local areas daily, to our Rehabilitation Facility, where we treat injured and orphaned dogs before returning them to the wild.</p>
              </div>
            </article>
            <aside className="rounded-[2rem] bg-bush p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Our community</p>
              <h2 className="mt-3 text-3xl font-black">Help human populations, too.</h2>
              <p className="mt-5 leading-8 text-white/70">Our education and outreach programs prioritise community spirit through a Children’s Bush Camp, Visitor Centre, collaborative art projects, conservation clubs, community gardens, and more.</p>
              <a href={donateUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full bg-ember px-6 py-3 text-sm font-bold">Donate &amp; get involved →</a>
            </aside>
          </div>

          <div className="mt-16 border-t border-stone-300 pt-12">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Our history</p>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">Conservation rooted in science</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-[0.75fr_1fr]">
              <blockquote className="rounded-[2rem] bg-ember p-7 text-xl font-bold leading-relaxed text-white sm:p-9">
                “Saving painted dogs is about far more than just the dogs. Really, it’s all about people.”
                <footer className="mt-5 text-sm font-semibold text-white/75">— Peter Blinston, PDC Executive Director</footer>
              </blockquote>
              <p className="text-base leading-8 text-stone-700 sm:text-lg">PDC evolved out of scientific research conducted in Hwange National Park in the mid 1990s. It became apparent that the vast majority of painted dog deaths outside Hwange National Park were due to human causes—snares, traffic accidents, shootings—driven by ignorance and prejudice towards the species.</p>
            </div>
          </div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
