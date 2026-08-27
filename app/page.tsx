import Navbar from "@/components/Navbar";
import MobileStickyBar from "@/components/MobileStickyBar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import SectionDivider from "@/components/SectionDivider";
import HowItWorks from "@/components/HowItWorks";
import Guarantees from "@/components/Guarantees";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <MobileStickyBar />
      <main className="flex-1">
        <Hero />
        <AboutUs />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <Guarantees />
        <SectionDivider />
        <LeadForm />
        <SectionDivider />
        <Faq />
      </main>
      <SectionDivider />
      <Footer />
    </>
  );
}
