"use client";

import { motion } from "framer-motion";

const milestones = [
  { year: "2018", title: "HALTEV Berdiri", desc: "Didirikan dengan visi menjadi platform IT learning terbaik di Indonesia." },
  { year: "2019", title: "1.000 Alumni Pertama", desc: "Batch pertama bootcamp fullstack menghasilkan 1.000+ alumni yang sukses masuk industri." },
  { year: "2021", title: "Ekspansi Nasional", desc: "Membuka 5 kantor & training center di Jabodetabek dan mulai kelas online nasional." },
  { year: "2022", title: "Authorized Testing Center", desc: "Resmi menjadi authorized testing center BNSP dan Certiport untuk sertifikasi internasional." },
  { year: "2023", title: "10.000+ Alumni", desc: "Melampaui 10.000 alumni aktif dengan 200+ perusahaan hiring partner." },
  { year: "2024", title: "AI-Integrated Curriculum", desc: "Seluruh kurikulum diperbarui mengintegrasikan AI tools dan metodologi pembelajaran modern." },
];

export default function TimelineSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-900/40 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Perjalanan Kami
          </span>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dari Mimpi ke{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Kenyataan
            </span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="absolute left-[72px] sm:left-[88px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-blue-500/50 to-transparent"
          />

          <div className="space-y-0">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-6 pb-10 relative"
              >
                {/* Year */}
                <div className="w-16 sm:w-20 flex-shrink-0 text-right pt-0.5">
                  <span className="text-cyan-600 dark:text-cyan-400 font-black text-base sm:text-lg">
                    {m.year}
                  </span>
                </div>

                {/* Dot */}
                <div className="flex-shrink-0 flex items-center justify-center mt-1.5 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.3, delay: i * 0.1 + 0.2, type: "spring", stiffness: 300 }}
                    className="w-4 h-4 rounded-full bg-cyan-500 border-2 border-white dark:border-slate-950 shadow-md shadow-cyan-500/40"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-500/40 hover:shadow-md transition-all duration-300">
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                      {m.title}
                    </h4>
                    <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
