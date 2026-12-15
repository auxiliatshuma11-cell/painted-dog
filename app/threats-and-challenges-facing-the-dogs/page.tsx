import PublicPageHeader from "@/components/PublicPageHeader";
import AboutSubnav from "@/components/AboutSubnav";
import { donateUrl } from "@/lib/content";

export const instant = false;

export default function ThreatsChallengesPage() {
  return (
    <PublicPageHeader
      eyebrow="About us"
      title="Threats & challenges"
      description="The biggest threats to painted dogs come from humans."
      image="https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978/1516690866894-BRL1P3D1F1UVACCTOA2C/Broken+Rifle-30.jpg"
      subnav={<AboutSubnav active="/threats-and-challenges-facing-the-dogs" />}
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr]">
            <article>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Understanding the risks</p>
              <h2 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">Human causes remain the greatest danger.</h2>
              <div className="mt-8 space-y-6 text-lg leading-8 text-stone-600">
                <p>Painted dogs are injured and killed in snares and road accidents. Expanding human settlement reduces suitable habitat for them and their prey.</p>
                <p>They are also susceptible to diseases such as rabies and distemper from domestic dogs.</p>
                <p>Human ignorance and misinformation are perhaps one of the biggest issues facing the painted dog population. Local landowners may believe painted dogs are dangerous or indiscriminate hunters.</p>
              </div>
            </article>

            <aside className="rounded-[2rem] bg-bush p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Disease</p>
              <h2 className="mt-3 text-3xl font-black">One dog can affect an entire group.</h2>
              <blockquote className="mt-6 border-l-4 border-ember pl-5 leading-8 text-white/75">
                “A disease can permeate an entire group through just one dog, and wipe out a whole pack.”
                <footer className="mt-3 text-sm text-ember">— Peter Blinston</footer>
              </blockquote>
            </aside>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              ["Snares & poaching", "Traps and snares cause injury and death. Painted dogs cover long distances and can encounter many traps."],
              ["Habitat pressure", "Roads and expanding human settlement reduce habitat for painted dogs and the prey they depend on."],
              ["Perception & disease", "Education helps reduce fear and misinformation while monitoring helps control disease and protect packs."],
            ].map(([title, text], index) => (
              <article key={title} className="rounded-[1.75rem] border border-stone-200 bg-white p-7">
                <span className="text-5xl font-black text-ember/15">0{index + 1}</span>
                <h2 className="mt-4 text-2xl font-black">{title}</h2>
                <p className="mt-4 leading-8 text-stone-600">{text}</p>
              </article>
            ))}
          </div>

          <a href={donateUrl} target="_blank" rel="noopener noreferrer" className="mt-16 flex max-w-3xl items-center justify-between rounded-[2rem] bg-ember px-7 py-8 text-white sm:px-9">
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/70">Help protect painted dogs</span>
              <span className="mt-2 block text-3xl font-black">Donate &amp; get involved</span>
            </span>
            <span className="text-4xl">→</span>
          </a>
        </div>
      </section>
    </PublicPageHeader>
  );
}
