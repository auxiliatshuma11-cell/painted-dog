import Image from "next/image";
import PublicPageHeader from "@/components/PublicPageHeader";
import AboutSubnav from "@/components/AboutSubnav";
import { donateUrl } from "@/lib/content";

export const instant = false;

const team = [
  {
    name: "Peter Blinston",
    role: "PDC Executive Director",
    image: "/pdc-team-images/peter-blinston.jpg",
    description:
      "Peter first learned of the plight of the African wild dog as an eight-year-old boy growing up in England. He moved to Zimbabwe in 1997 to help establish Painted Dog Conservation. He has guided programs addressing threats to painted dogs, including anti-poaching units and the Wilton Nsimango Children’s Bush Camp.",
  },
  {
    name: "David Kuvawoga",
    role: "Director of Operations",
    image: "/pdc-team-images/david-kuvawoga.jpg",
    description:
      "David joined PDC in 2015 and holds a Bachelor’s in Nature Conservation and a Master of Science in Environmental Conservation. His experience includes Wildlife and Habitat Management, Human Resources, Training and Development, Project Management, and Research and Monitoring.",
  },
  {
    name: "Wilton Nsimango",
    role: "Education & Community Development Programs Director",
    image: "/pdc-team-images/wilton-nsimango.jpg",
    description:
      "Wilton joined PDC in 2004 after 17 years in education. A qualified and trained teacher, he leads world-class conservation education at the Children’s Bush Camp and local schools.",
  },
  {
    name: "Sanelisiwe E. “Emma” Mlilo",
    role: "Chief Administration Officer",
    image: "/pdc-team-images/emma-mlilo.jpg",
    description:
      "Emma joined PDC in 2009 and holds an LLB with Honours and a Master of Science focused on human-wildlife conflict. A 2021 Mandela Washington Fellow, she combines legal expertise and conservation insight to guide PDC’s administration.",
  },
  {
    name: "Wendy Blakeley",
    role: "Iganyana Arts & Crafts Coordinator",
    image: "/pdc-team-images/wendy-blakeley.jpg",
    description:
      "Wendy began fundraising for PDC in 1995 and helped establish the project in Zimbabwe. She set up the Iganyana project in 2002 and developed world-famous snare wire art and conservation education partnerships.",
  },
  {
    name: "Agnes Ncube",
    role: "Iganyana Arts & Crafts Manager",
    image: "/pdc-team-images/agnes-ncube.jpg",
    description:
      "Agnes joined PDC as Supervisor for Iganyana Arts Center in 2004. She coordinates 24 artisans and 70 basket weavers and applies the painted dogs’ teamwork to the Centre’s day-to-day operations.",
  },
  {
    name: "Doubt Nkomo",
    role: "Maintenance Manager",
    image: "/pdc-team-images/doubt-nkomo.jpg",
    description:
      "Doubt joined PDC in 2003 and is highly skilled in building and maintenance. He previously shared his time between Bush Camp guiding and construction before becoming PDC’s full-time Maintenance Manager.",
  },
  {
    name: "Jealous Mpofu",
    role: "Chief Tracker & Field Manager",
    image: "/pdc-team-images/jealous-mpofu.jpg",
    description:
      "Jealous joined PDC as a tracker in March 1997. He uses radio telemetry, expert tracking and bush knowledge to monitor painted dog packs and lead treatment efforts for injured dogs.",
  },
  {
    name: "Last Marozhe",
    role: "Mechanic & Workshop Manager",
    image: "/pdc-team-images/last-marozhe.jpg",
    description:
      "Last joined PDC in 2008 after 14 years as a mechanic with a Land Rover specialist. He maintains PDC vehicles for reliable, all-weather rescue missions and trains young mechanics.",
  },
  {
    name: "Maria Njamba",
    role: "Senior Tour Guide & Front Office Manager",
    image: "/pdc-team-images/maria-njamba.jpg",
    description:
      "Maria joined PDC in 2004 and later became Front Office Manager at the Visitors Centre. She welcomes guests, gives facility tours and shares the story of conservation and community change.",
  },
  {
    name: "Ganizani Phiri",
    role: "Education Officer",
    image: "/pdc-team-images/ganizani-phiri.jpg",
    description:
      "Ganizani joined PDC in 2010 with extensive experience in teaching, wildlife and community development. His background includes education, professional guiding and World Food Programme projects.",
  },
  {
    name: "Ronnie Sibanda",
    role: "Marketing & Communications Manager",
    image: "/pdc-team-images/ronnie-sibanda.jpg",
    description:
      "Ronnie joined PDC in 2017 to amplify conservation messages and protect painted dogs from extinction. He manages social media and communications strategy and speaks Nambya, Tonga, Ndebele and Shona.",
  },
];

export default function PdcTeamPage() {
  return (
    <PublicPageHeader
      eyebrow="About us"
      title="The PDC team"
      description="Meet the people protecting painted dogs and strengthening conservation in Zimbabwe."
      image="/pdc-team-images/banner-pdc-team.jpg"
      subnav={<AboutSubnav active="/pdc-team" />}
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Our people</p>
              <h2 className="mt-3 text-3xl font-black sm:text-5xl">Working together for painted dogs</h2>
            </div>
          </div>

          <article className="mt-10 overflow-hidden rounded-[2rem] bg-bush text-white shadow-[0_24px_70px_rgba(23,17,15,.14)] md:grid md:grid-cols-[42%_1fr]">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[430px]">
              <Image
                src="/pdc-team-images/peter-blinston.jpg"
                alt="Peter Blinston"
                fill
                priority
                sizes="(min-width: 768px) 42vw, 100vw"
                className="photo-crop object-[50%_28%]"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">PDC Executive Director</p>
              <h3 className="mt-3 text-4xl font-black">Peter Blinston</h3>
              <div className="mt-5 space-y-4 leading-8 text-white/70">
                <p>
                  Peter first learned of the plight of the African wild dog as an eight-year-old boy growing up in England. He moved to Zimbabwe in 1997 to help establish Painted Dog Conservation (PDC), bringing passion, interpersonal skills, business knowledge and management experience.
                </p>
                <p>
                  Peter has guided programs addressing threats to painted dogs, including anti-poaching units and the world-class Wilton Nsimango Children’s Bush Camp. He has built a capable team of local staff who play a critical role in changing local attitudes towards conservation.
                </p>
              </div>
            </div>
          </article>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[...team.slice(1).filter((person) => person.name !== "Ronnie Sibanda"), team.find((person) => person.name === "Ronnie Sibanda")!].map((person) => (
              <article
                key={person.name}
                className="relative overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="photo-crop object-[50%_28%]"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-savanna">{person.role}</p>
                  <h3 className="mt-3 text-2xl font-black">{person.name}</h3>
                  <p className="mt-4 leading-8 text-stone-600">{person.description}</p>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-16" aria-labelledby="apu-team-heading">
            <div className="flex items-end justify-between border-b border-stone-300 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">On patrol</p>
                <h2 id="apu-team-heading" className="mt-3 text-3xl font-black sm:text-5xl">Anti-Poaching Team</h2>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
              <article className="grid overflow-hidden rounded-[1.75rem] bg-bush text-white shadow-sm md:grid-cols-[280px_1fr]">
                <div className="relative min-h-80 md:min-h-[420px]">
                  <Image
                    src="/pdc-team-images/enock-zulu.jpg"
                    alt="Enock Zulu"
                    fill
                    sizes="(min-width: 768px) 280px, 100vw"
                    className="photo-crop object-[50%_30%]"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">Anti-Poaching Unit Manager</p>
                  <h3 className="mt-3 text-3xl font-black">Enock Zulu</h3>
                  <p className="mt-5 leading-8 text-white/70">
                    Enock joined PDC in 2010 after retirement from the police force, where he served for 25 years. He schedules and organises bush patrols for the APU to remove snares and release snared animals, and oversees K9 patrol dogs and community volunteer units.
                  </p>
                </div>
              </article>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <article className="rounded-[1.75rem] border border-stone-200 bg-white p-7 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">PDC’s first female scouts</p>
                  <h3 className="mt-3 text-2xl font-black">Debra Maphosa</h3>
                  <p className="mt-3 leading-7 text-stone-600">
                    One of PDC’s first female anti-poaching scouts.
                  </p>
                  <div className="mt-5 border-t border-stone-200 pt-5">
                    <h4 className="text-xl font-black">Belinda Ncube</h4>
                    <p className="mt-2 leading-7 text-stone-600">
                      Volunteer APU leader and PDC anti-poaching ranger.
                    </p>
                  </div>
                </article>

                <article className="rounded-[1.75rem] bg-ember p-7 text-white shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">Community volunteer</p>
                  <h3 className="mt-3 text-2xl font-black">Simisiwe Ngwenya</h3>
                  <p className="mt-3 leading-7 text-white/80">
                    Community volunteer who joined PDC in 2017.
                  </p>
                </article>
              </div>
            </div>

            <figure className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm">
              <div className="relative aspect-[16/7] min-h-64">
                <Image
                  src="/pdc-team-images/anti-poaching-team.jpg"
                  alt="Anti-Poaching Team"
                  fill
                  sizes="100vw"
                  className="photo-crop object-[50%_42%]"
                />
              </div>
              <figcaption className="px-6 py-5">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">PDC field team</p>
                <p className="mt-1 text-xl font-black">Anti-Poaching Team</p>
              </figcaption>
            </figure>
          </section>

          <a
            href={donateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-16 flex max-w-3xl items-center justify-between rounded-[2rem] bg-ember px-7 py-8 text-white sm:px-9"
          >
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/70">Stand with the team</span>
              <span className="mt-2 block text-3xl font-black">Donate &amp; get involved</span>
            </span>
            <span className="text-4xl">→</span>
          </a>
        </div>
      </section>
    </PublicPageHeader>
  );
}
