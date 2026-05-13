"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { programs } from "@/data/programs";
import ProgramCard from "./ProgramCard";
import SectionTitle from "@/components/public/shared/SectionTitle";
import { Program, PROGRAM_TYPE_LABEL } from "@/types";

const tabs: { label: string; value: Program["type"] | "all" }[] = [
  { label: "Semua", value: "all" },
  { label: PROGRAM_TYPE_LABEL.bootcamp, value: "bootcamp" },
  { label: PROGRAM_TYPE_LABEL.reguler, value: "reguler" },
  { label: PROGRAM_TYPE_LABEL.intensive, value: "intensive" },
];

export default function ProgramShowcase() {
  const [activeTab, setActiveTab] = useState<Program["type"] | "all">("all");
  const published = programs.filter((p) => p.is_published);
  const filtered =
    activeTab === "all" ? published : published.filter((p) => p.type === activeTab);

  return (
    <section id="program-showcase" className="bg-white dark:bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Program Kami"
          title="Pilih Program yang"
          highlight="Tepat Untukmu"
          subtitle="Dari bootcamp intensif hingga kursus reguler, kami punya jalur belajar untuk setiap tingkat kemampuan dan tujuan karir."
        />

        {/* Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab.value
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-200 dark:border-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
