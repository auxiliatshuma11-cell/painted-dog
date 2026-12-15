import Image from "next/image";
import PublicPageHeader from "@/components/PublicPageHeader";
import AboutSubnav from "@/components/AboutSubnav";
import { donateUrl } from "@/lib/content";

export const instant = false;

const programs = [
  {
    title: "Wilton Nsimango Children's Bush Camp",
    text: "Almost 1,000 local grade-six children attend each year. Each child stays four days and gets to see painted dogs up close at our Rehabilitation Facility. Attendance is free, and more than 14,000 children had attended as of 2024.",
    image: "/pdc-team-images/education-bush-camp.jpg",
    alt: "Children taking part in education and outreach at PDC",
    position: "object-[50%_38%]",
  },
  {
    title: "Community outreach",
    text: "We teach locals the importance of caring for their environment and ecosystem. We visit schools bordering Hwange National Park, build nature corners, and form conservation clubs.",
    image: "/pdc-team-images/education-community-outreach.jpg",
    alt: "Community leaders gathered for a PDC community engagement meeting",
    position: "object-[50%_40%]",
  },
  {
    title: "Community development",
    text: "We build nutritional gardens with irrigation systems next to boreholes and support women’s groups through sustainable natural resource use and income-generating garden projects.",
    image: "/pdc-team-images/education-community-borehole.jpg",
    alt: "A community borehole supported by Painted Dog Conservation",
    position: "object-[50%_48%]",
  },
  {
    title: "Visitor Centre",
    text: "Our Interpretive Hall opened in 2007 to educate visitors on painted dogs and nearby Hwange National Park, with artwork, trails and staff who can explain the world of the painted dog.",
    image: "/pdc-team-images/education-visitor-centre.jpg",
    alt: "Maria welcoming guests inside the PDC Visitors Centre",
    position: "object-[50%_44%]",
  },
  {
    title: "Iganyana Art Centre",
    text: "Established in 2003, the centre provides art training and facilities for youth and adults. Artists are paid per piece and also learn about conservation through sustainable design and materials.",
    image: "/pdc-team-images/education-iganyana-arts-centre.jpg",
    alt: "Artwork and artisans at the Iganyana Arts Centre",
    position: "object-[50%_36%]",
  },
];

export default function EducationOutreachPage() {
  return (
    <PublicPageHeader
      eyebrow="About us"
      title="Education & outreach"
      description="Working with local communities, farmers and children to improve awareness and perception of painted dogs."
      image="/pdc-team-images/education-bush-camp.jpg"
      subnav={<AboutSubnav active="/education-and-outreach-programs" />}
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {programs.map((program, index) => (
              <article
                key={program.title}
                className={`overflow-hidden rounded-[1.75rem] border border-stone-200 shadow-sm ${
                  index === 4 ? "bg-bush text-white md:col-span-2 md:grid md:grid-cols-[1.08fr_0.92fr]" : "bg-white"
                }`}
              >
                <div className={`relative ${index === 4 ? "aspect-[16/10] md:aspect-auto md:min-h-[420px]" : "aspect-[16/10]"}`}>
                  <Image
                    src={program.image}
                    alt={program.alt}
                    fill
                    sizes={index === 4 ? "(min-width: 768px) 54vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                    className={`photo-crop ${program.position}`}
                  />
                </div>
                <div className={`p-7 sm:p-9 ${index === 4 ? "md:flex md:flex-col md:justify-center" : ""}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-ember">0{index + 1}</p>
                  <h2 className="mt-3 text-3xl font-black">{program.title}</h2>
                  <p className={`mt-5 leading-8 ${index === 4 ? "text-white/70" : "text-stone-600"}`}>
                    {program.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_340px]">
            <blockquote className="rounded-[2rem] bg-ember p-7 text-xl font-bold leading-relaxed text-white sm:p-9">
              “It is our deep felt belief that in order to make a difference and win in conservation, it is paramount to change lives.”
              <footer className="mt-5 text-sm text-white/75">— Wilton Nsimango, PDC Education and Community Development Programs Manager</footer>
            </blockquote>
            <a href={donateUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-[2rem] bg-bush px-7 py-8 text-white transition hover:-translate-y-1 sm:px-9">
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.24em] text-ember">Support education</span>
                <span className="mt-2 block text-2xl font-black">Donate &amp; get involved</span>
              </span>
              <span className="text-3xl text-ember">→</span>
            </a>
          </div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
