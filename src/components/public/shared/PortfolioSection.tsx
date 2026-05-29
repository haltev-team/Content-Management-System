"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Code2 } from "lucide-react";

const avatarUrl: Record<string, string> = {
  "port-1": "https://randomuser.me/api/portraits/men/22.jpg",
  "port-2": "https://randomuser.me/api/portraits/women/33.jpg",
  "port-3": "https://randomuser.me/api/portraits/men/47.jpg",
  "port-4": "https://randomuser.me/api/portraits/women/52.jpg",
  "port-5": "https://randomuser.me/api/portraits/men/61.jpg",
  "port-6": "https://randomuser.me/api/portraits/women/19.jpg",
};
import SectionTitle from "./SectionTitle";
import { portfolios } from "@/data/portfolios";

export default function PortfolioSection() {
  return (
    <section className="bg-gray-50 dark:bg-slate-900/50 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Portofolio Alumni"
          title="Karya Nyata dari"
          highlight="Murid HALTEV"
          subtitle="Bukan sekadar teori — lihat project yang sudah dibangun dan diluncurkan oleh alumni kami."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-600 hover:shadow-xl hover:shadow-gray-200/80 dark:hover:shadow-black/30 overflow-hidden transition-all duration-300"
            >
              {/* Project image */}
              <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={`https://picsum.photos/seed/${item.image_seed}/600/300`}
                  alt={item.project_title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {item.live_url && (
                  <a
                    href={item.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium mb-1">
                  {item.program}
                </p>
                <h3 className="text-gray-900 dark:text-white font-semibold text-base leading-snug mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {item.project_title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>

                {/* Tech stack */}
                <div className="flex items-center gap-1.5 flex-wrap mb-4">
                  <Code2 className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  {item.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Student */}
                <div className="flex items-center gap-2.5 pt-4 border-t border-gray-100 dark:border-slate-800">
                  <div className="relative w-7 h-7 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-cyan-500/20">
                    <Image
                      src={avatarUrl[item.id] ?? "https://randomuser.me/api/portraits/men/1.jpg"}
                      alt={item.student_name}
                      fill
                      className="object-cover"
                      sizes="28px"
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                    {item.student_name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
