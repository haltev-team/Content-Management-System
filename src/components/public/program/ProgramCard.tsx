import Link from "next/link";
import { ArrowRight, Clock, BarChart2, Users } from "lucide-react";
import {
  Program,
  PROGRAM_TYPE_LABEL,
  PROGRAM_LEVEL_LABEL,
  AUDIENCE_LABEL,
} from "@/types";
import { getCategoryById } from "@/data/categories";
import { getSchedulesByProgramId, getProgramStatus, ProgramStatus } from "@/data/schedules";

const typeBadgeClass: Record<Program["type"], string> = {
  bootcamp:
    "bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20",
  reguler:
    "bg-cyan-50 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/20",
  intensive:
    "bg-purple-50 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/20",
  certification:
    "bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/20",
};

const levelColorClass: Record<Program["level"], string> = {
  beginner: "text-green-600 dark:text-green-400",
  intermediate: "text-yellow-600 dark:text-yellow-400",
  advanced: "text-orange-600 dark:text-orange-400",
};

const statusConfig: Record<ProgramStatus, { label: string; className: string; dot: string }> = {
  open: {
    label: "Buka Pendaftaran",
    className: "bg-green-500/90 text-white",
    dot: "bg-green-300",
  },
  running: {
    label: "Sedang Berjalan",
    className: "bg-blue-500/90 text-white",
    dot: "bg-blue-300",
  },
  full: {
    label: "Kelas Penuh",
    className: "bg-orange-500/90 text-white",
    dot: "bg-orange-300",
  },
  closed: {
    label: "Ditutup",
    className: "bg-gray-500/80 text-white",
    dot: "bg-gray-300",
  },
};

const categoryGradient: Record<string, string> = {
  "cat-1": "from-blue-600 to-cyan-500",
  "cat-2": "from-indigo-600 to-blue-500",
  "cat-3": "from-pink-600 to-rose-500",
  "cat-4": "from-red-600 to-orange-500",
  "cat-5": "from-green-600 to-teal-500",
  "cat-6": "from-purple-600 to-violet-500",
  "cat-7": "from-slate-600 to-gray-500",
  "cat-8": "from-yellow-600 to-amber-500",
  "cat-9": "from-sky-600 to-blue-500",
};

function getInitials(title: string): string {
  const words = title
    .replace(/[&/-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && w.toLowerCase() !== "dan");
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function ProgramCard({ program }: { program: Program }) {
  const category = getCategoryById(program.category_id);
  const gradient =
    categoryGradient[program.category_id] ?? "from-blue-600 to-cyan-500";
  const durationLabel =
    program.type === "bootcamp"
      ? `${program.duration_weeks / 4} Bulan`
      : program.type === "intensive"
        ? "24 Sesi"
        : "16 Sesi";

  const programSchedules = getSchedulesByProgramId(program.id);
  const openSchedule = programSchedules.find((s) => s.is_open);
  const status = getProgramStatus(program.id, programSchedules);
  const statusCfg = statusConfig[status];

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(program.discounted_price ?? program.price);

  return (
    <div className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-600 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/80 dark:hover:shadow-black/30 overflow-hidden h-full">
      {/* Thumbnail */}
      <div
        className={`relative h-60 overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center`}
      >
        <span className="text-white/25 font-black text-7xl leading-none select-none tracking-tight group-hover:scale-105 transition-transform duration-500">
          {getInitials(program.title)}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`inline-block px-2.5 py-1 rounded-full border text-xs font-semibold ${typeBadgeClass[program.type]}`}
          >
            {PROGRAM_TYPE_LABEL[program.type]}
          </span>
          {program.audience === "kids" && (
            <span className="inline-block px-2.5 py-1 rounded-full border bg-yellow-50 dark:bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-500/20 text-xs font-semibold">
              {AUDIENCE_LABEL[program.audience]}
            </span>
          )}
        </div>
        {/* Status badge */}
        <div className="absolute bottom-3 left-3">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${statusCfg.className}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot} animate-pulse`} />
            {statusCfg.label}
          </span>
        </div>
        {program.discounted_price && (
          <div className="absolute top-3 right-3">
            <span className="inline-block px-2 py-1 rounded-lg bg-red-500 text-white text-xs font-bold">
              DISKON
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs text-gray-500 dark:text-gray-500 mb-1">
          {category?.name}
        </p>
        <h3 className="text-gray-900 dark:text-white font-semibold text-base leading-snug mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
          {program.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
          {program.short_description}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500 mb-4">
          <span
            className={`flex items-center gap-1 ${levelColorClass[program.level]}`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            {PROGRAM_LEVEL_LABEL[program.level]}
          </span>
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
            <Clock className="w-3.5 h-3.5" />
            {durationLabel}
          </span>
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
            <Users className="w-3.5 h-3.5" />
            {openSchedule
              ? `${openSchedule.seats_filled}/${openSchedule.seats_total} peserta`
              : `Maks ${program.max_enrollment}`}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-gray-900 dark:text-white font-bold text-base">
            {formattedPrice}
          </span>
          {program.discounted_price && (
            <span className="text-gray-500 dark:text-gray-500 text-xs line-through">
              {new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              }).format(program.price)}
            </span>
          )}
        </div>

        <Link
          href={`/programs/${program.slug}`}
          className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 text-sm font-medium hover:border-cyan-400 hover:text-cyan-600 dark:hover:border-cyan-500/50 dark:hover:text-cyan-400 transition-colors"
        >
          Lihat Detail
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
