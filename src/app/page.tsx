import Navbar from "@/components/public/navbar/Navbar";
import Hero from "@/components/public/hero/Hero";
import ProgramSearch from "@/components/public/program/ProgramSearch";
import ProgramShowcase from "@/components/public/program/ProgramShowcase";
import TrustedCompanies from "@/components/public/shared/TrustedCompanies";
import Testimonials from "@/components/public/testimonials/Testimonials";
import FAQ from "@/components/public/faq/FAQ";
import Footer from "@/components/public/footer/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProgramSearch />
        <ProgramShowcase />
        <TrustedCompanies />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
