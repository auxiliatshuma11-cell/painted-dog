import PublicPageHeader from "@/components/PublicPageHeader";
import { donateUrl, footer } from "@/lib/content";

export const instant = false;

const levels = [
  ["$50", "Provides materials for the Iganyana Arts Center."],
  ["$150", "Feeds an orphaned or injured dog at our rehabilitation facility."],
  ["$250", "Pays for one month’s fuel for the Education Programme vehicle."],
  ["$350", "Provides one month salary for one APU member."],
  ["$400", "Feeds the dogs in our rehab for one month."],
  ["$800", "Buys one protective radio collar for a painted dog."],
  ["$2,700", "Pays for one classroom of 45 children to attend bush camp."],
  ["$5,000", "Keeps our Research and Monitoring team in the field for a month."],
  ["$10,000", "Provides annual upkeep for our Children’s Bush Camp or Rehabilitation Facility."],
  ["$15,000", "Helps drill and establish a borehole in a local rural community."],
];

export default function DonatePage() {
  return (
    <PublicPageHeader
      eyebrow="Your support makes conservation possible"
      title="Help us save the painted dog"
      description="We rely entirely on the generosity of our supporters to continue our work here in Zimbabwe."
      image="https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978/1628158700986-0EUQYVJMQHPFWXZXQZ3C/_ND58054.jpg"
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Help us with a donation</p>
              <h2 className="mt-3 text-3xl font-black sm:text-5xl">Every contribution protects a wild future.</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {levels.map(([amount, impact]) => (
                  <article key={amount} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                    <p className="text-2xl font-black text-ember">{amount}</p>
                    <p className="mt-2 leading-7 text-stone-600">{impact}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="h-fit rounded-[2rem] bg-bush p-7 text-white shadow-[0_24px_70px_rgba(23,17,15,.14)] sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Donate online</p>
              <h2 className="mt-3 text-3xl font-black">Wildlife Conservation Network</h2>
              <p className="mt-5 leading-8 text-white/70">
                100% of your donation will be sent directly to Painted Dog Conservation. WCN is a US nonprofit 501(c)3 organization.
              </p>
              <a
                href={donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex min-h-14 items-center justify-center rounded-full bg-ember px-6 text-sm font-bold uppercase tracking-wide text-white transition hover:-translate-y-1 hover:bg-savanna"
              >
                Donate Online →
              </a>
              <p className="mt-5 text-xs leading-6 text-white/50">Tax ID #30-0108469</p>
            </aside>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] border border-stone-200 bg-white p-7 sm:p-9">
              <h2 className="text-2xl font-black">Donate via cheque</h2>
              <div className="mt-6 space-y-5 text-sm leading-7 text-stone-600">
                <p><strong className="text-bush">USA:</strong> Painted Dog Conservation, c/o Wildlife Conservation Network, 209 Mississippi Street, San Francisco, CA 94107, USA. Tel: 415.202.6380.</p>
                <p><strong className="text-bush">Europe:</strong> Stichting Painted Dog Conservation, Terwindtplein 3, 2807 RP, Gouda, The Netherlands.</p>
                <p><strong className="text-bush">UK:</strong> Painted Dog Conservation UK, Grey Lourie, High Rd, Cookham Rise, Berkshire, SL6 9JS, UK. (Registered Charity #1074559.)</p>
                <p><strong className="text-bush">Australia:</strong> Painted Dog Conservation Incorporated, 45 Warratah Boulevard, Canning Vale, WA, 6155 or PO 637, South Perth, WA, 6951.</p>
              </div>
            </article>
            <article className="rounded-[2rem] bg-ember p-7 text-white sm:p-9">
              <h2 className="text-2xl font-black">Help us by getting involved</h2>
              <p className="mt-5 leading-8 text-white/85">
                Follow us on Facebook, Twitter and Instagram and help us spread the word. Visit PDC in Zimbabwe and learn more about our work.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`mailto:${footer.email}`} className="rounded-full bg-white px-5 py-3 text-sm font-bold text-bush">Contact us</a>
                <a href={footer.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-5 py-3 text-sm font-bold">Facebook</a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
