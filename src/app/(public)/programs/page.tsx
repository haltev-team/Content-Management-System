import { Suspense } from "react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";
import ProgramCard from "@/components/public/program/ProgramCard";
import Reveal from "@/components/public/shared/Reveal";
import { programs } from "@/data/programs";
import { categories } from "@/data/categories";
import { Program } from "@/types";
import ProgramFilters from "./ProgramFilters";
import { BookOpen, Search } from "lucide-react";

interface Props {
  searchParams: Promise<{
    type?: string;
    category?: string;
    level?: string;
    audience?: string;
    q?: string;
  }>;
}

export const metadata = {
  title: "Semua Program — HALTEV",
  description: "Temukan program bootcamp, kursus reguler, dan kursus intensif terbaik di HALTEV untuk memulai karir teknologimu.",
};

export default async function ProgramsPage({ searchParams }: Props) {
  const { type, category, level, audience, q } = await searchParams;

  const query = q?.trim().toLowerCase() ?? "";

  const filtered = programs.filter((p) => {
    if (!p.is_published) return false;
    if (type && type !== "all" && p.type !== (type as Program["type"])) return false;
    if (category && category !== "all" && p.category_id !== category) return false;
    if (level && level !== "all" && p.level !== (level as Program["level"])) return false;
    if (audience && audience !== "all" && p.audience !== (audience as Program["audience"])) return false;
    if (query) {
      const haystack = `${p.title} ${p.short_description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const activeType = type ?? "all";
  const activeCategory = category ?? "all";
  const activeLevel = level ?? "all";
  const activeAudience = audience ?? "all";
  const activeQuery = q ?? "";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-slate-950">
        {/* Hero */}
        <section className="relative pt-28 pb-16 overflow-hidden bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-cyan-100 dark:bg-cyan-500/5 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-blue-100 dark:bg-blue-500/5 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <BookOpen className="w-3.5 h-3.5" />
                {filtered.length} Program Tersedia
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Semua{" "}
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Program
                </span>
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
                Dari bootcamp intensif hingga kursus reguler, temukan jalur belajar yang paling sesuai
                dengan tujuan karirmu.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Programs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Filters */}
          <div className="mb-8">
            <Suspense fallback={<div className="h-14 rounded-2xl bg-gray-100 dark:bg-slate-800 animate-pulse" />}>
              <ProgramFilters
                categories={categories}
                activeType={activeType}
                activeCategory={activeCategory}
                activeLevel={activeLevel}
                activeAudience={activeAudience}
                activeQuery={activeQuery}
              />
            </Suspense>
          </div>

          {/* Results count */}
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Menampilkan <span className="font-semibold text-gray-900 dark:text-white">{filtered.length}</span> program
            {activeQuery && (
              <> untuk <span className="font-semibold text-cyan-600 dark:text-cyan-400">&quot;{activeQuery}&quot;</span></>
            )}
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-gray-900 dark:text-white font-semibold text-lg mb-2">
                Program tidak ditemukan
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs">
                Coba ubah atau hapus filter untuk melihat lebih banyak program.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
