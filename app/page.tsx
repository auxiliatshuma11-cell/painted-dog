import AnnualReportBanner from "@/components/AnnualReportBanner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import DidYouKnow from "@/components/DidYouKnow";
import Gallery from "@/components/Gallery";
import Updates from "@/components/Updates";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import VideoSection from "@/components/VideoSection";
import DonationCta from "@/components/DonationCta";

export const instant = false;

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AnnualReportBanner />
      <Intro />
      <DidYouKnow />
      <Gallery />
      <VideoSection />
      <Updates />
      <DonationCta />
      <ContactForm />
      <Footer />
    </>
  );
}
