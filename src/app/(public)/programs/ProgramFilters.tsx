"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { Category, ProgramType, ProgramLevel, AudienceType } from "@/types";

interface Props {
  categories: Category[];
  activeType: string;
  activeCategory: string;
  activeLevel: string;
  activeAudience: string;
  activeQuery: string;
}

const typeOptions: { label: string; value: string }[] = [
  { label: "Semua Jenis", value: "all" },
  { label: "Bootcamp", value: "bootcamp" },
  { label: "Kursus Reguler", value: "reguler" },
  { label: "Kursus Intensif", value: "intensive" },
];

const levelOptions: { label: string; value: string }[] = [
  { label: "Semua Level", value: "all" },
  { label: "Pemula", value: "beginner" },
  { label: "Menengah", value: "intermediate" },
  { label: "Lanjutan", value: "advanced" },
];

const audienceOptions: { label: string; value: string }[] = [
  { label: "Semua Peserta", value: "all" },
  { label: "Profesional", value: "professional" },
  { label: "Korporat", value: "corporate" },
  { label: "Anak-anak", value: "kids" },
];

export default function ProgramFilters({
  categories,
  activeType,
  activeCategory,
  activeLevel,
  activeAudience,
  activeQuery,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(activeQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setQuery(activeQuery);
  }, [activeQuery]);

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/programs?${params.toString()}`);
  };

  const handleSearch = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      update("q", value.trim());
    }, 350);
  };

  const clearSearch = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setQuery("");
    update("q", "");
  };

  const selectClass =
    "px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 text-sm focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer";

  return (
    <div className="flex flex-col gap-3">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Cari nama program, topik, atau keahlian..."
          className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-gray-200 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-500 transition-colors"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-3.5 h-3.5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Filter dropdowns */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800">
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm font-medium mr-1">
          <SlidersHorizontal className="w-4 h-4" />
          Filter:
        </div>

        <select
          value={activeType}
          onChange={(e) => update("type", e.target.value)}
          className={selectClass}
        >
          {typeOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <select
          value={activeCategory}
          onChange={(e) => update("category", e.target.value)}
          className={selectClass}
        >
          <option value="all">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={activeLevel}
          onChange={(e) => update("level", e.target.value)}
          className={selectClass}
        >
          {levelOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <select
          value={activeAudience}
          onChange={(e) => update("audience", e.target.value)}
          className={selectClass}
        >
          {audienceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
