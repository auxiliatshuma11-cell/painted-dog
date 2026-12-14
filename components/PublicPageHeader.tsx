import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  children: React.ReactNode;
  subnav?: React.ReactNode;
};

export default function PublicPageHeader({ eyebrow, title, description, image, children, subnav }: Props) {
  return (
    <>
      <Navbar />
      <main>
        <header className="relative min-h-[440px] overflow-hidden bg-bush pt-20 text-white sm:min-h-[520px]">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
          <div className="relative mx-auto flex min-h-[420px] max-w-7xl items-end px-5 pb-14 sm:min-h-[500px] sm:px-8 sm:pb-16">
            <div className="max-w-3xl border-l-4 border-ember pl-5 sm:pl-8">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-200">{eyebrow}</p>
              <h1 className="mt-4 text-5xl font-black leading-[.98] tracking-tight sm:text-7xl">{title}</h1>
              {description && (
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">{description}</p>
              )}
            </div>
          </div>
        </header>
        {subnav}
        {children}
      </main>
      <Footer />
    </>
  );
}
