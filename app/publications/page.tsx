import PublicPageHeader from "@/components/PublicPageHeader";

export const instant = false;

const reports = [
  ["PDC Annual Research Report 2024", "/s/PDC-Annual-Research-Report-2024.pdf"],
  ["PDC Research Annual Report 2023", "/s/Painted-Dog-Conservation-Annual-Report-2023-_FINALE.pdf"],
  ["2021 PDC Research Annual Report", "/s/PDC-Annual-Research-Report_2021.pdf"],
  ["2020 PDC Research Annual Report", "/s/PDC-Annual-Research-Report-2020.pdf"],
  ["2019 PDC Research Report", "/s/PDC-Research-Report-2019.pdf"],
  ["2018 PDC Annual Research Report", "/s/PDC-ANNUAL-RESEARCH-REPORT2018-PETER.pdf"],
  ["2017 PDC Annual Research Report", "/s/PDC-Annual-Research-Report-2017.pdf"],
  ["2016 PDC Annual Research Report", "/s/PDC-ANNUAL-Research-REPORT-2016.pdf"],
  ["2015 PDC Annual Research Report", "/s/PDC-ANNUAL-RESEARCH-REPORT-REVISED-ZPWMA-2015.pdf"],
  ["2014 PDC Research Annual Report", "/s/PDC-Research-Annual-Report-2014.pdf"],
];

const papers = [
  ["Sandoval Serés, ME", "Impact of interspecific competition on African wild dogs in an ecosystem with artificial perennial water provision", "Thesis, 2024"],
  ["Sandoval-Serés, Mbizah, Phiri and others", "Food resource competition between African wild dogs and larger carnivores", "Ecology and Evolution, 2024"],
  ["Van der Meer, Mutonhori, Ngwenya, Madzikanda", "Coprophagy of African wild dog faeces by spotted hyaenas and hooded vultures", "African Journal of Ecology 60: 87-90, 2022"],
  ["Sandoval-Seres, Moyo, Madhlamoto and others", "Long-distance African wild dog dispersal within the Kavango-Zambezi transfrontier conservation area", "African Journal of Ecology, 2022"],
  ["Pays, Blanchard, Chamaillé-James and others", "Disentangling the roles of bottom-up and top-down drivers in the trade-off between food acquisition and safety", "Functional Ecology 35: 435-449, 2020"],
];

export default function PublicationsPage() {
  return (
    <PublicPageHeader
      eyebrow="Research & evidence"
      title="Publications"
      description="Research annual reports and scientific papers supporting effective painted dog conservation."
      image="/African Wild Dogs on a Sunlit Mound.png"
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Annual reports</p>
              <h2 className="mt-3 text-3xl font-black sm:text-5xl">Research reports</h2>
              <div className="mt-8 space-y-3">
                {reports.map(([title, href], index) => (
                  <a
                    key={href}
                    href={`https://www.painteddog.org${href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 transition hover:border-ember/40 hover:shadow-md"
                  >
                    <span className="font-bold text-bush">{title}</span>
                    <span className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand text-sm font-bold text-ember group-hover:bg-ember group-hover:text-white">{index + 1}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Scientific papers</p>
              <h2 className="mt-3 text-3xl font-black sm:text-5xl">Selected publications</h2>
              <div className="mt-8 divide-y divide-stone-200 rounded-[2rem] border border-stone-200 bg-white px-6 sm:px-8">
                {papers.map(([author, title, publication]) => (
                  <article key={title} className="py-6">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-ember">{author}</p>
                    <h3 className="mt-2 text-lg font-bold leading-snug">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">{publication}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
