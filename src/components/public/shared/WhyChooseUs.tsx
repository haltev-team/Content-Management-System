"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, Award, Briefcase, Clock, HeartHandshake } from "lucide-react";
import SectionTitle from "./SectionTitle";

const reasons = [
  {
    icon: Users,
    title: "Mentor Praktisi Industri",
    description:
      "Belajar langsung dari praktisi yang aktif bekerja di perusahaan teknologi terkemuka, bukan sekadar teori.",
  },
  {
    icon: BookOpen,
    title: "Kurikulum Berbasis AI",
    description:
      "Materi selalu diperbarui mengikuti tren industri dan mengintegrasikan AI tools ke dalam setiap program.",
  },
  {
    icon: Briefcase,
    title: "Jaminan Karir",
    description:
      "Tim career support kami membantu persiapan CV, portofolio, dan koneksi ke 200+ hiring partner.",
  },
  {
    icon: Award,
    title: "Sertifikat Diakui Industri",
    description:
      "Sertifikat kelulusan HALTEV diakui oleh ratusan perusahaan teknologi nasional dan internasional.",
  },
  {
    icon: Clock,
    title: "Jadwal Fleksibel",
    description:
      "Pilih kelas pagi, malam, weekend, atau online — dirancang untuk profesional dan mahasiswa aktif.",
  },
  {
    icon: HeartHandshake,
    title: "Komunitas Seumur Hidup",
    description:
      "Bergabung dengan jaringan 10.000+ alumni aktif yang saling mendukung dan berbagi peluang karir.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 dark:bg-slate-900/50 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Mengapa HALTEV"
          title="Bukan Sekadar Kursus,"
          highlight="Investasi Karir Nyata"
          subtitle="Kami menggabungkan kurikulum berbasis industri, mentor berpengalaman, dan dukungan karir untuk memastikan kesuksesanmu."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-100 dark:group-hover:bg-cyan-500/20 transition-colors">
                <item.icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <h3 className="text-gray-900 dark:text-white font-semibold text-base mb-1.5">
                  {item.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
