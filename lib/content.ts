// All website information lives here. To use your exact original wording,
// just edit the text in this file.

const SITE = "https://www.painteddog.org";
const IMG = "https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978";

export const donateUrl = "https://donate.wildnet.org/?fund=Painted_Dog__";
export const annualReportUrl =
  "https://mailchi.mp/painteddog/reflecting-on-2025-annual-report-17362438?e=10569c1f1b";

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "News Updates", href: "/news-updates" },
  { label: "FAQ", href: "/faq" },
  { label: "Donate", href: "/donate" },
  { label: "Publications", href: "/publications" },
  { label: "Contact Us", href: "/#contact" },
];

export const heroImage = "/African Wild Dogs on a Sunlit Mound.png";

export const intro = {
  title: "African wild dogs are one of the most endangered species in all of Africa.",
  subtitle: "Fewer than 7,000 African wild dogs are left across the entire continent.",
  paragraphs: [
    "Painted dogs, also known as African wild or hunting dogs, are beautiful, unique and fascinating social animals. They may not be as famous as their trunked, horned or maned neighbours.",
    "They are native to Africa and are not found in the wild anywhere else on the planet. They live in small pockets across a handful of countries, including Zimbabwe, the home of Painted Dog Conservation. There are roughly 700 painted dogs in Zimbabwe, and we work with local populations of both humans and dogs, through conservation, education and outreach programs, to help them not only survive, but thrive.",
  ],
  missionCaption: "An introduction to Painted Dog Conservation (PDC). Saving the painted dog is our mission.",
  buttons: [
    { label: "About Us", href: `${SITE}/who-we-are` },
    { label: "About the dogs", href: `${SITE}/about-painted-dogs` },
    { label: "FAQ", href: `${SITE}/faq` },
  ],
};

export const legal = {
  title: "In Zimbabwe, painted dogs are protected under the following Statutory Instruments (SI):",
  items: [
    {
      label: "SI 2020-071 Parks and Wild Life (Specially Protected Animals) Regulations, 2020",
      href: `${SITE}/s/SI-2020-071-Parks-and-Wild-Life-Specially-Protected-Animals-Regulations-2020.pdf`,
    },
    {
      label: "SI 56 and 57 of 2012 of the Parks and Wildlife Act",
      href: `${SITE}/s/Statutory-Instrument-SI-56-and-57-of-2012-for-distribution.pdf`,
    },
  ],
};

export const didYouKnow =
  "Mother knows best: painted dogs live in matriarchal societies, with packs of up to 30 members all answering to an alpha female.";

export const gallery = [
  { src: `${IMG}/1516286912492-889MWN5M4ACNV2LGS7Q9/_SCF6090.JPG`, alt: "Painted dogs" },
  { src: `${IMG}/1516286906762-WV3W0W9F9ZJMRO7LICB7/DSCF0418.JPG`, alt: "Painted dogs" },
  { src: `${IMG}/1516287054489-CQGTFUZQ0K1TIWY84C8F/DSCN0017.JPG`, alt: "Painted dogs" },
  { src: `${IMG}/1516287056472-505WYYOSIYQDK6FLO4GG/DSCN0114.JPG`, alt: "Painted dogs" },
  { src: `${IMG}/1516287309606-CM73WN65A6HLMRRSMEHM/DSCN9962.JPG`, alt: "Painted dogs" },
  { src: `${IMG}/1516287254704-8VN8VQBLAZGGO71RIE56/Joy+at+Work.+all+abt+the+Dogs.jpg`, alt: "Joy at work" },
  { src: `${IMG}/1516287555796-BU1ZGKWL3O4EOAHQKFQ9/Off+to+BushCAmp.+Joy+for+old+and+young.JPG`, alt: "Off to Bush Camp" },
  { src: `${IMG}/1516287593796-WX6DWW6KPREKY78B5XJ2/Playtime.jpg`, alt: "Playtime" },
];

export const updates = [
  {
    title: "Slow Down. Stay Alert. Protect Wildlife.",
    text: "A road awareness campaign is underway at Cross Mabale with ZimParks, the Traffic Safety Council of Zimbabwe, the Zimbabwe Republic Police and Hwange Rural District Council, supported by Panthera's Tasking Coordination Group for the Greater Hwange Ecosystem.",
    image: `${IMG}/1796915722149-D3BFZ7M98EZW08QLBECA/image-asset.jpeg`,
    href: "https://www.instagram.com/p/DgxWabPhrO3/",
  },
  {
    title: "Healthy communities protect wildlife",
    text: "On World AIDS Day we stood with the communities of Dete, Hwange and beyond who live alongside painted dogs every day.",
    image: `${IMG}/1796833641645-HPXO65SJIBU6MLDO2S2G/image-asset.jpeg`,
    href: "https://www.instagram.com/p/Dgu7ZWPhWH9/",
  },
  {
    title: "A new generation of protectors",
    text: "In Gwayi, eight new scouts joined our Anti-Poaching Unit, which now has 32 members. Enock Zulu retired after 16 years of service. Our Protecting Those Who Protect campaign aims to raise US$75,000 for accommodation for 12 APU members, with a stretch target of US$150,000 and a US$50,000 matching fund pledged.",
    image: `${IMG}/1796743359070-3P9W9KBLK0JKTYDFRWH8/image-asset.jpeg`,
    href: "https://www.instagram.com/p/DgsLx4rNJDC/",
  },
  {
    title: "National Tree Planting Day",
    text: "We planted trees with learners at Lupote Secondary School, the Lupote Community Anti-Poaching Volunteers and the Sikumi Forestry Commission.",
    image: `${IMG}/1796570425745-QW0VIKTHKYDY2BI9ZMQD/image-asset.jpeg`,
    href: "https://www.instagram.com/p/DgnJ9BIHmbe/",
  },
  {
    title: "Giving Tuesday",
    text: "Protecting Those Who Protect: investing in the people who make wildlife protection possible.",
    image: `${IMG}/1796134380077-9SL5UXC0CMUOKVHLHIYC/image-asset.jpeg`,
    href: "https://www.instagram.com/p/DgZ3tmXBkkT/",
  },
  {
    title: "Celebrating Young Conservation Champions",
    text: "Learners from Dopota and Main Camp Primary Schools excelled in the Wildlife and Environment Zimbabwe Quiz Competitions, with Main Camp winning the 2026 National Championship.",
    image: `${IMG}/1794400599467-0FXPZ1HH6NX11GV5N7NX/image-asset.jpeg`,
    href: "https://www.instagram.com/p/DfmdfPtFpUi/",
  },
];

export const footer = {
  name: "Painted Dog Conservation",
  pvo: "PVO 13/2005",
  address: "PO BOX 72, Dete, Zimbabwe",
  phone: "+263772162852",
  email: "info@painteddog.org",
  facebook: "https://www.facebook.com/PaintedDogsZimbabwe",
  instagram: "http://instagram.com/painted_dog_conservation/",
};
