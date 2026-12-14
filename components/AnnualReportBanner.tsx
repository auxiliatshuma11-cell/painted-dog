import { annualReportUrl } from "@/lib/content";

export default function AnnualReportBanner() {
  return (
    <a
      href={annualReportUrl}
      className="group block border-y border-bush/10 bg-[#23282f] px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-savanna"
    >
      <span>Painted Dog Conservation Annual Report 2025</span>
      <span className="ml-3 inline-block transition group-hover:translate-x-1" aria-hidden="true">→</span>
    </a>
  );
}
