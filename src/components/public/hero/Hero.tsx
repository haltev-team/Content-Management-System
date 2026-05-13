"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Users, BookOpen, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "10.000+", label: "Alumni" },
  { icon: BookOpen, value: "50+", label: "Program" },
  { icon: Award, value: "95%", label: "Tingkat Penempatan" },
  { icon: TrendingUp, value: "3x", label: "Rata-rata Kenaikan Gaji" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-slate-950">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-blue-100 dark:bg-blue-600/8 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full bg-cyan-100 dark:bg-cyan-500/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-sky-50 dark:bg-blue-500/5 blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.8) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          Platform IT Learning #1 di Indonesia
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight mb-6"
        >
          Belajar Teknologi &{" "}
          <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
            AI
          </span>{" "}
          <br className="hidden sm:block" />
          dari Pemula hingga Profesional
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-500 dark:text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10"
        >
          Kuasai skill digital terkini bersama mentor berpengalaman. Program Bootcamp, Kursus
          Reguler, dan Intensif dirancang untuk mempersiapkanmu berkarir di industri teknologi.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
          >
            Lihat Semua Program
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/konsultasi"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-semibold text-base hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            Konsultasi Gratis
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 p-4 rounded-2xl bg-gray-50 dark:bg-slate-900/60 border border-gray-100 dark:border-slate-800/60"
            >
              <Icon className="w-5 h-5 text-cyan-500 mb-1" />
              <span className="text-gray-900 dark:text-white font-bold text-2xl">{value}</span>
              <span className="text-gray-400 dark:text-gray-500 text-xs text-center">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
