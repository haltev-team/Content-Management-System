"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { getFeaturedTestimonials } from "@/data/testimonials";
import SectionTitle from "@/components/public/shared/SectionTitle";

const avatarUrl: Record<string, string> = {
  "t-1": "https://randomuser.me/api/portraits/men/32.jpg",
  "t-2": "https://randomuser.me/api/portraits/women/44.jpg",
  "t-3": "https://randomuser.me/api/portraits/men/55.jpg",
  "t-4": "https://randomuser.me/api/portraits/women/68.jpg",
  "t-5": "https://randomuser.me/api/portraits/men/71.jpg",
  "t-6": "https://randomuser.me/api/portraits/women/26.jpg",
  "t-7": "https://randomuser.me/api/portraits/men/43.jpg",
};

export default function Testimonials() {
  const items = getFeaturedTestimonials();

  return (
    <section className="bg-white dark:bg-slate-950 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Testimoni"
          title="Apa Kata"
          highlight="Alumni Kami"
          subtitle="Ribuan alumni HALTEV telah membuktikan bahwa belajar di sini membuka pintu karir nyata."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col p-6 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-600 transition-colors"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <Quote className="w-7 h-7 text-cyan-300 dark:text-cyan-500/40 mb-3 flex-shrink-0" />
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed flex-1 mb-6">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-cyan-500/20">
                  <Image
                    src={avatarUrl[t.id] ?? "https://randomuser.me/api/portraits/men/1.jpg"}
                    alt={t.author_name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-gray-900 dark:text-white font-semibold text-sm">
                    {t.author_name}
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs">
                    {t.title} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
