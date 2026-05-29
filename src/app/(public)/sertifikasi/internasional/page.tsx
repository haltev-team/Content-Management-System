import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";
import Reveal from "@/components/public/shared/Reveal";
import { Construction } from "lucide-react";

export default function SertifikasiInternasionalPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <Reveal className="text-center px-4">
          <Construction className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Sertifikasi Internasional
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Halaman sedang dalam pengembangan.</p>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
