"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

const jenisOptions = [
  { label: "Semua Jenis", value: "all" },
  { label: "Bootcamp", value: "bootcamp" },
  { label: "Kursus Reguler", value: "reguler" },
  { label: "Kursus Intensif", value: "intensive" },
];

const kategoriOptions = [
  { label: "Semua Kategori", value: "all" },
  { label: "Data Science & AI", value: "cat-1" },
  { label: "AI-Driven Software Engineering", value: "cat-2" },
  { label: "Digital Marketing with AI", value: "cat-3" },
  { label: "Modern Cyber Security", value: "cat-4" },
  { label: "AI Based Quality Assurance", value: "cat-5" },
  { label: "AI-Integrated Game Development", value: "cat-6" },
  { label: "Microsoft Office & AI Tools", value: "cat-7" },
  { label: "Smart AI Coding for Kids", value: "cat-8" },
];

export default function ProgramSearch() {
  const [jenis, setJenis] = useState("all");
  const [kategori, setKategori] = useState("all");
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (jenis !== "all") params.set("type", jenis);
    if (kategori !== "all") params.set("category", kategori);
    router.push(`/programs?${params.toString()}`);
  };

  return (
    <section className="bg-gray-50 dark:bg-slate-900 py-10 border-y border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-400 dark:text-gray-500 text-xs font-semibold mb-6 uppercase tracking-wider">
          Temukan Program yang Tepat Untukmu
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 max-w-2xl mx-auto">
          <select
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
            className="w-full sm:flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          >
            {jenisOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="w-full sm:flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          >
            {kategoriOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <button
            onClick={handleSearch}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20"
          >
            <Search className="w-4 h-4" />
            Cari Program
          </button>
        </div>
      </div>
    </section>
  );
}
