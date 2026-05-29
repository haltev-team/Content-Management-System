"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, BookOpen } from "lucide-react";
import { ProgramPhase } from "@/types";

export default function CurriculumAccordion({ phases }: { phases: ProgramPhase[] }) {
  const [openPhase, setOpenPhase] = useState<number | null>(null);

  const toggle = (phase: number) =>
    setOpenPhase((prev) => (prev === phase ? null : phase));

  return (
    <div className="space-y-3">
      {phases.map((phase, idx) => {
        const isOpen = openPhase === phase.phase;
        return (
          <div
            key={phase.phase}
            className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
              isOpen
                ? "border-cyan-400 dark:border-cyan-500/50 bg-white dark:bg-slate-900"
                : "border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-gray-300 dark:hover:border-slate-700"
            }`}
          >
            {/* Header */}
            <button
              onClick={() => toggle(phase.phase)}
              className="w-full flex items-center gap-4 p-5 text-left"
            >
              {/* Phase number */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                    : "bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400"
                }`}
              >
                {phase.phase}
              </div>

              {/* Title */}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">
                  Fase {phase.phase} · {phase.topics.length} topik
                </p>
                <h3
                  className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${
                    isOpen
                      ? "text-cyan-600 dark:text-cyan-400"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  {phase.title}
                </h3>
              </div>

              {/* Chevron */}
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="flex-shrink-0"
              >
                <ChevronDown
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isOpen ? "text-cyan-500" : "text-gray-400 dark:text-gray-500"
                  }`}
                />
              </motion.div>
            </button>

            {/* Expandable content */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-5 pb-5 border-t border-gray-100 dark:border-slate-800 pt-4">
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
                      {phase.description}
                    </p>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Topik yang dipelajari
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {phase.topics.map((topic, i) => (
                        <motion.span
                          key={topic}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.04, duration: 0.2 }}
                          className="px-3 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-medium border border-cyan-200 dark:border-cyan-500/20"
                        >
                          {topic}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
