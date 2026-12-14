import PublicPageHeader from "@/components/PublicPageHeader";
import { donateUrl } from "@/lib/content";

export const instant = false;

const dogFaq = [
  ["IS THE ALPHA MALE the BIGGEST MOST AGGRESSIVE DOG?", "No the best word you can use to describe the alpha male (and female) is personality. They are born leaders and it’s this characteristic that makes them an alpha."],
  ["Who is the top dog in the pack?", "The alpha female is the top dog. The rest of the pack support her and provide for her pups."],
  ["Can painted dogs breed with domestic dogs?", "No they are too genetically distinct from domestic dogs, rather like human beings and baboons!"],
  ["Is a painted dog the same as a wild dog?", "Yes. We like to use painted dog as the common name but the species has been given many common names, such as Cape Hunting Dog, Painted Wolf, African Wild Dog, or Wild Dog."],
  ["How many painted dogs are left? are they endangered?", "Sadly, yes, very much so. Fewer than 7,000 painted dogs are left in Africa. They have disappeared from most of the countries in which they previously existed. Painted dogs are one of the most endangered animals in the wild."],
  ["What do the dogs eat - both at the rehab centre and in the wild?", "At the rehab centre we feed them cow and goat meat. In the wild, painted dogs especially enjoy duiker, kudu, and impala, and these make up 80% of their diet."],
  ["How fast can the dogs run?", "When they go hunting they can reach speeds of up to 65 kilometres (40 miles) per hour when chasing their prey!"],
  ["Are they diurnal or nocturnal?", "Painted dogs are mainly active during the daytime. They usually hunt early in the morning or late in the afternoon."],
  ["Where do painted dogs live?", "Painted dogs used to be widely distributed; today they are only found in Zimbabwe, Tanzania, Botswana, and South Africa. Fewer than 700 dogs are left in Zimbabwe."],
];

const pdcFaq = [
  ["How long has PDC been helping painted dogs?", "Painted Dog Conservation (PDC) was founded in 1992. The aim of this project is to protect the painted dogs, also known as African wild dog, through action and education."],
  ["How effective are the collars you use, and how much do they cost?", "A single protective retro-reflective collar costs about $800."],
  ["Can I see the dogs at your Rehabilitation Centre?", "Yes, if there are any at the given moment."],
  ["When can I visit the PDC rehab facility or visitor centre?", "Our Visitor Center is open 7 days a week from 8am-5pm."],
  ["Do you offer game drives to go and see the dogs in the wild?", "We don’t offer these since we are a conservation organisation and not a tour operator."],
  ["I cannot donate. Is there any way in which I can help?", "You can help by telling other people that painted dogs are endangered and facing extinction, and by following and sharing PDC on Facebook, Twitter and Instagram."],
];

function FaqList({ items }: { items: string[][] }) {
  return (
    <div className="space-y-3">
      {items.map(([question, answer]) => (
        <details key={question} className="group rounded-2xl border border-stone-200 bg-white px-5 py-1 shadow-sm open:border-ember/30">
          <summary className="cursor-pointer list-none py-5 pr-10 font-bold leading-snug [&::-webkit-details-marker]:hidden">
            <span className="relative block">
              {question}
              <span className="absolute -right-1 top-0 text-2xl font-light text-ember transition group-open:rotate-45" aria-hidden="true">+</span>
            </span>
          </summary>
          <p className="pb-5 pr-8 leading-8 text-stone-600">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export default function FaqPage() {
  return (
    <PublicPageHeader
      eyebrow="Questions answered"
      title="Frequently Asked Questions"
      description="Learn more about painted dogs and Painted Dog Conservation."
      image="https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978/1516778550025-JYY0UAAOCJCQGJZGH9B9/willbl-pdc-123.jpg"
    >
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-black sm:text-5xl">FAQs about the painted dogs</h2>
            <a href={donateUrl} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-ember px-6 py-3 text-sm font-bold text-white sm:inline-flex">Donate</a>
          </div>
          <div className="mt-8"><FaqList items={dogFaq} /></div>

          <h2 className="mt-16 text-3xl font-black sm:text-5xl">FAQs about PDC</h2>
          <div className="mt-8"><FaqList items={pdcFaq} /></div>
        </div>
      </section>
    </PublicPageHeader>
  );
}
