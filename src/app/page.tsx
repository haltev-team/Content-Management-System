import Navbar from "@/components/public/navbar/Navbar";
import Hero from "@/components/public/hero/Hero";
import ProgramSearch from "@/components/public/program/ProgramSearch";
import ProgramShowcase from "@/components/public/program/ProgramShowcase";
import TrustedCompanies from "@/components/public/shared/TrustedCompanies";
import WhyChooseUs from "@/components/public/shared/WhyChooseUs";
import GallerySection from "@/components/public/shared/GallerySection";
import PortfolioSection from "@/components/public/shared/PortfolioSection";
import Testimonials from "@/components/public/testimonials/Testimonials";
import FAQ from "@/components/public/faq/FAQ";
import Footer from "@/components/public/footer/Footer";
import PopupAd from "@/components/public/shared/PopupAd";

export default function HomePage() {
  return (
    <>
      <PopupAd />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProgramSearch />
        <ProgramShowcase />
        <TrustedCompanies />
        <WhyChooseUs />
        <GallerySection />
        <PortfolioSection />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
