import PublicPageHeader from "@/components/PublicPageHeader";
import { donateUrl } from "@/lib/content";
import AboutSubnav from "@/components/AboutSubnav";

export const instant = false;

const subjects = [
  ["Packs", "A single pack can comprise as few as two and more than 30 painted dogs, but around six is the minimum for a successful hunting and breeding group. Each is ruled by an alpha male and female pair."],
  ["Puppies", "Usually only the alpha female carries a litter for 69-72 days, producing around 10-11 pups. Pups become fully-fledged pack hunters at around 12 months old."],
  ["Prey", "Painted dogs mainly prey on small to medium-sized antelope such as kudu, impala, and duiker. Rarely, they take wildebeest, eland, and buffalo."],
  ["Socialisation", "Painted dog packs are very strongly bonded together and have even been seen mourning lost family members. They have a rich and complex social life."],
  ["Communication", "Pups ask for food with thin, bird-like calls, while adults use a deep, haunting hoo call, distinct ear positions, and changes in body posture."],
  ["Hunting", "An adult painted dog eats around 4 kg of carcass per day. Hunting is swift and efficient, mostly occurring in the morning or at dusk."],
];

export default function AboutDogsPage() {
  return (
    <PublicPageHeader
      eyebrow="Meet the species"
      title="A unique species"
      description="You’d be forgiven for confusing these mottled, big-eared animals for hyenas—but they’re distinctly different creatures."
      image="/African Wild Dogs on a Sunlit Mound.png"
      subnav={<AboutSubnav active="/about-painted-dogs" />}
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map(([title, text], index) => (
              <article key={title} className="relative overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white p-7 shadow-sm">
                <span className="text-5xl font-black text-ember/15">0{index + 1}</span>
                <h2 className="mt-4 text-2xl font-black">{title}</h2>
                <p className="mt-4 leading-8 text-stone-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 grid overflow-hidden rounded-[2rem] bg-bush text-white md:grid-cols-[1fr_0.8fr]">
            <div className="p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Their future</p>
              <h2 className="mt-4 text-3xl font-black sm:text-5xl">Fewer than 7,000 remain.</h2>
              <p className="mt-5 leading-8 text-white/70">They are classified as endangered on the IUCN Red List and need our help to escape extinction.</p>
              <a href={donateUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full bg-ember px-7 py-3 text-sm font-bold">Protect the species →</a>
            </div>
            <blockquote className="border-t border-white/10 p-7 text-xl font-bold leading-relaxed text-white/85 md:border-l md:border-t-0 sm:p-10">
              “Suddenly they were there, lean, ghost-like shapes in the moonlight with Mickey Mouse ears.”
              <footer className="mt-5 text-sm text-ember">— An extract from Shadows in The Forest by C.D. McClelland</footer>
            </blockquote>
          </div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
