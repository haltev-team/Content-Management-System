"use client";

import { motion } from "framer-motion";
import { getFeaturedPrograms } from "@/data/programs";
import ProgramCard from "./ProgramCard";
import SectionTitle from "@/components/public/shared/SectionTitle";

export default function ProgramShowcase() {
  const featured = getFeaturedPrograms();

  return (
    <section id="program-showcase" className="bg-white dark:bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Program Unggulan"
          title="Program Terpopuler"
          highlight="di HALTEV"
          subtitle="Dari bootcamp intensif hingga kursus reguler, kami punya jalur belajar untuk setiap tingkat kemampuan dan tujuan karir."
        />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="h-full"
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </div>

        {/* View all */}
        <div className="mt-12 text-center">
          <a
            href="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-medium hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            Lihat Semua Program
          </a>
        </div>
      </div>
    </section>
  );
}
