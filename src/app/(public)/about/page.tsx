import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";
import AnimatedStats from "@/components/public/shared/AnimatedStats";
import TimelineSection from "@/components/public/shared/TimelineSection";
import Reveal from "@/components/public/shared/Reveal";
import Image from "next/image";
import { Target, Eye, Heart, MessageCircle, MapPin } from "lucide-react";

export const metadata = {
  title: "Tentang Kami — HALTEV",
  description: "Kenali lebih dalam tentang HALTEV, misi kami, dan tim di balik platform IT learning terpercaya di Indonesia.",
};

const values = [
  {
    icon: Target,
    title: "Berorientasi Hasil",
    description: "Setiap program dirancang dengan satu tujuan: mempersiapkan kamu untuk sukses di dunia kerja nyata, bukan sekadar lulus ujian.",
  },
  {
    icon: Eye,
    title: "Transparan & Jujur",
    description: "Kami percaya pada transparansi penuh — dari kurikulum, biaya, hingga peluang kerja yang realistis setelah lulus.",
  },
  {
    icon: Heart,
    title: "Komunitas Saling Dukung",
    description: "HALTEV bukan hanya tempat belajar, tapi komunitas seumur hidup yang saling mendukung dan tumbuh bersama.",
  },
];

const milestones = [
  { year: "2018", title: "HALTEV Berdiri", desc: "Didirikan dengan visi menjadi platform IT learning terbaik di Indonesia." },
  { year: "2019", title: "1.000 Alumni Pertama", desc: "Batch pertama bootcamp fullstack menghasilkan 1.000+ alumni yang sukses masuk industri." },
  { year: "2021", title: "Ekspansi Nasional", desc: "Membuka 5 kantor & training center di Jabodetabek dan mulai kelas online nasional." },
  { year: "2022", title: "Authorized Testing Center", desc: "Resmi menjadi authorized testing center BNSP dan Certiport untuk sertifikasi internasional." },
  { year: "2023", title: "10.000+ Alumni", desc: "Melampaui 10.000 alumni aktif dengan 200+ perusahaan hiring partner." },
  { year: "2024", title: "AI-Integrated Curriculum", desc: "Seluruh kurikulum diperbarui mengintegrasikan AI tools dan metodologi pembelajaran modern." },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80", alt: "Suasana kelas" },
  { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80", alt: "Workshop" },
  { src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80", alt: "Mentoring" },
  { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80", alt: "Coding session" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white dark:bg-slate-950">

        {/* Hero */}
        <section className="relative pt-28 pb-0 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-blue-100 dark:bg-blue-600/8 blur-3xl" />
            <div className="absolute top-20 -right-20 w-[400px] h-[400px] rounded-full bg-cyan-100 dark:bg-cyan-500/8 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-20">
              {/* Text */}
              <Reveal direction="left">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
                  Tentang Kami
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
                  Kami Ada untuk Membantumu{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Sukses di Dunia Digital
                  </span>
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-8">
                  HALTEV adalah platform IT learning yang didirikan dengan satu keyakinan sederhana: setiap orang berhak mendapatkan pendidikan teknologi berkualitas tinggi yang benar-benar mempersiapkan mereka untuk karir nyata.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/programs"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
                  >
                    Lihat Program
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-800 dark:text-white font-semibold text-sm hover:bg-gray-50 dark:hover:bg-slate-700 hover:border-gray-400 dark:hover:border-slate-500 transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Hubungi Kami
                  </a>
                </div>
              </Reveal>

              {/* Single group photo */}
              <Reveal direction="right" delay={0.15} className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10">
                <Image
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80"
                  alt="Tim HALTEV"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <span className="text-white font-semibold text-sm bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    Tim & Alumni HALTEV
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Stats — animated */}
        <section className="border-y border-gray-100 dark:border-slate-800/60 bg-gray-50 dark:bg-slate-900/40 py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedStats />
          </div>
        </section>

        {/* Visi Misi */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
                Visi & Misi
              </span>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Menjadi Jembatan antara{" "}
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Bakat dan Peluang
                </span>
              </h2>
            </div>

            {/* Visi + Misi cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <Reveal direction="left">
                <div className="p-7 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-500/5 dark:to-blue-500/5 border border-cyan-100 dark:border-cyan-500/10 h-full">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
                    <Eye className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3">Visi</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Menjadi ekosistem pendidikan teknologi terdepan di Asia Tenggara yang melahirkan talenta digital berkualitas dunia dari Indonesia.
                  </p>
                </div>
              </Reveal>
              <Reveal direction="right" delay={0.1}>
                <div className="p-7 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 h-full">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                    <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3">Misi</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-400 marker:text-cyan-500">
                    <li>Menyediakan kurikulum berbasis industri yang selalu diperbarui</li>
                    <li>Menghubungkan talenta dengan ratusan perusahaan teknologi terkemuka</li>
                    <li>Membuat pendidikan IT berkualitas dapat diakses oleh semua kalangan</li>
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Values — 3 col */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {values.map(({ icon: Icon, title, description }, i) => (
                <Reveal key={title} delay={i * 0.1} direction="up">
                  <div className="flex flex-col gap-3 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 h-full">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{title}</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <TimelineSection />

        {/* Location */}
        <section className="py-20 bg-gray-50 dark:bg-slate-900/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
                Lokasi Kami
              </span>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Kunjungi Kantor Pusat HALTEV
              </h2>
            </div>

            <Reveal>
              <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-800 shadow-sm">
                <iframe
                  src="https://www.google.com/maps?q=South+Quarter+Dome+Tower+A+Jl+RA+Kartini+Cilandak+Jakarta+Selatan&output=embed"
                  className="w-full h-[400px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi HALTEV"
                />
                <div className="flex items-start gap-3 p-5 bg-white dark:bg-slate-900">
                  <MapPin className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    South Quarter Dome Tower A Lt. 16, Jl. R.A. Kartini Kav. 8, Cilandak, Jakarta Selatan, DKI Jakarta 12430
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1400&q=80"
              alt="CTA background"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-cyan-900/80" />
          </div>
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Siap Mulai Perjalananmu?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Bergabunglah dengan 10.000+ alumni yang sudah membuktikan bahwa karir digital impian bisa diraih.
              </p>
            </Reveal>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/programs"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 transition-colors shadow-lg"
              >
                Lihat Semua Program
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/40 hover:border-white/60 text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
