import { donateUrl, intro, legal } from "@/lib/content";

export default function Intro() {
  return (
    <section className="bg-sand px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Our mission</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Conservation starts with understanding</h2>
            <div className="mt-8 space-y-6">
              {intro.paragraphs.map((p) => (
                <p key={p} className="text-base leading-8 text-stone-700 sm:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_24px_70px_rgba(23,17,15,.08)]">
            <div className="bg-ember px-7 py-6 text-white sm:px-9">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/75">Conservation in action</p>
              <h2 className="mt-2 text-2xl font-bold">Help them survive, and thrive.</h2>
              <a
                href={donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-bush transition hover:-translate-y-0.5 hover:bg-sand"
              >
                Donate &amp; get involved →
              </a>
            </div>
            <div className="p-7 sm:p-9">
            <h2 className="text-xl font-bold leading-snug">{legal.title}</h2>
            <ul className="mt-6 space-y-4">
              {legal.items.map((i) => (
                <li key={i.label}>
                  <a href={i.href} className="group flex items-start gap-3 font-semibold leading-snug text-savanna">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ember transition group-hover:scale-150" />
                    <span className="underline-offset-4 group-hover:underline">{i.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </div>

        <p className="mt-16 border-t border-stone-300 pt-8 text-center text-lg font-semibold italic text-stone-600 sm:text-xl">{intro.missionCaption}</p>
      </div>
    </section>
  );
}
