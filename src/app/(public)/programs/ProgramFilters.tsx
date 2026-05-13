"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Category, ProgramType, ProgramLevel, AudienceType } from "@/types";

interface Props {
  categories: Category[];
  activeType: string;
  activeCategory: string;
  activeLevel: string;
  activeAudience: string;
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
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/programs?${params.toString()}`);
  };

  const selectClass =
    "px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 text-sm focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer";

  return (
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
  );
}
