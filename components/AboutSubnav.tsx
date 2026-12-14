import Link from "next/link";

const links = [
  { label: "About us", href: "/about" },
  { label: "Conservation programs", href: "/our-conservation-programs" },
  { label: "Education & outreach", href: "/education-and-outreach-programs" },
  { label: "Threats & challenges", href: "/threats-and-challenges-facing-the-dogs" },
  { label: "About the dogs", href: "/about-painted-dogs" },
  { label: "PDC team", href: "/pdc-team" },
];

export default function AboutSubnav({ active }: { active: string }) {
  return (
    <nav aria-label="About us navigation" className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 sm:px-8">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active === link.href ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 px-4 py-5 text-sm font-bold transition ${
              active === link.href
                ? "border-ember text-ember"
                : "border-transparent text-stone-600 hover:border-stone-300 hover:text-bush"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
