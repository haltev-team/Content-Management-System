"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Users, BookOpen, Award, TrendingUp, MessageCircle } from "lucide-react";

const stats = [
  { icon: Users,      target: 10000, suffix: "+", label: "Alumni" },
  { icon: BookOpen,   target: 50,    suffix: "+", label: "Program" },
  { icon: Award,      target: 95,    suffix: "%", label: "Tingkat Penempatan" },
  { icon: TrendingUp, target: 3,     suffix: "x", label: "Rata-rata Kenaikan Gaji" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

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
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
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
        <p className="text-gray-500 dark:text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Kuasai skill digital terkini bersama mentor berpengalaman. Program Bootcamp, Kursus
          Reguler, dan Intensif dirancang untuk mempersiapkanmu berkarir di industri teknologi.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
          >
            Lihat Semua Program
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-800 dark:text-white font-semibold text-base hover:bg-gray-50 dark:hover:bg-slate-700 hover:border-gray-400 dark:hover:border-slate-500 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Konsultasi Gratis
          </Link>
        </div>

        {/* Stats — animated counter */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {stats.map(({ icon: Icon, target, suffix, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 p-4 rounded-2xl bg-gray-50 dark:bg-slate-900/60 border border-gray-100 dark:border-slate-800/60"
            >
              <Icon className="w-5 h-5 text-cyan-500 mb-1" />
              <span className="text-gray-900 dark:text-white font-bold text-2xl">
                <Counter target={target} suffix={suffix} />
              </span>
              <span className="text-gray-400 dark:text-gray-500 text-xs text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
