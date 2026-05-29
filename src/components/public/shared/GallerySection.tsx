"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "./SectionTitle";

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    label: "Sesi Bootcamp",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    label: "Workshop Project",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
    label: "Suasana Kelas",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80",
    label: "Sesi Mentoring",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    label: "Coding Session",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    label: "Demo Day",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
    label: "Wisuda Alumni",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1560785496-3c9d27877182?w=800&q=80",
    label: "Diskusi Kelompok",
  },
];

const VISIBLE = 3;
const INTERVAL = 3500;

export default function GallerySection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % photos.length);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + photos.length) % photos.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, INTERVAL);
    return () => clearInterval(t);
  }, [paused, next]);

  const getVisible = () => {
    return Array.from({ length: VISIBLE }, (_, i) => photos[(current + i) % photos.length]);
  };

  return (
    <section
      className="bg-white dark:bg-slate-950 py-20 border-t border-gray-100 dark:border-slate-800/60"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Galeri"
          title="Suasana Belajar"
          highlight="di HALTEV"
          subtitle="Dari kelas intensif hingga demo day — inilah pengalaman belajar nyata yang menunggu kamu."
        />

        <div className="relative">
          {/* Carousel */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 overflow-hidden">
            <AnimatePresence mode="popLayout">
              {getVisible().map((photo) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="relative h-64 rounded-2xl overflow-hidden group"
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-white text-xs font-semibold bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {photo.label}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-gray-400 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-5 h-2 bg-cyan-500"
                      : "w-2 h-2 bg-gray-300 dark:bg-slate-700 hover:bg-cyan-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-gray-400 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
