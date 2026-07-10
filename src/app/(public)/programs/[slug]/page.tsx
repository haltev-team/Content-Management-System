import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Clock,
  Users,
  BarChart2,
  Calendar,
  Download,
  MessageCircle,
  ChevronRight,
  Star,
  ExternalLink,
  Quote,
  PlayCircle,
} from "lucide-react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getProgramBySlug, programs } from "@/data/programs";
import { getInstructorsByIds } from "@/data/instructors";
import { getSchedulesByProgramId } from "@/data/schedules";
import CurriculumAccordion from "@/components/public/program/CurriculumAccordion";
import { getTestimonialsByProgramId, getFeaturedTestimonials } from "@/data/testimonials";
import { getFAQsByProgramId, getGlobalFAQs } from "@/data/faqs";
import { getCategoryById } from "@/data/categories";
import {
  PROGRAM_TYPE_LABEL,
  PROGRAM_LEVEL_LABEL,
  Program,
} from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

// Weekend batches run fewer sessions/week than weekday batches, hence the markup.
const WEEKEND_SURCHARGE = 1.15;

export async function generateStaticParams() {
  return programs
    .filter((p) => p.is_published)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return {};
  return {
    title: `${program.title} — HALTEV`,
    description: program.short_description,
  };
}

// Light + dark variants
const typeBadgeClass: Record<Program["type"], string> = {
  bootcamp:
    "bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
  reguler:
    "bg-cyan-50 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/30",
  intensive:
    "bg-purple-50 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
  certification:
    "bg-amber-50 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
};

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const category = getCategoryById(program.category_id);
  const instructors = getInstructorsByIds(program.instructor_ids);
  const schedules = getSchedulesByProgramId(program.id);
  const openSchedules = schedules.filter(
    (s) => s.is_open && s.seats_filled < s.seats_total,
  );
  const programTestimonials = getTestimonialsByProgramId(program.id);
  const testimonials = programTestimonials.length >= 3
    ? programTestimonials.slice(0, 3)
    : [
        ...programTestimonials,
        ...getFeaturedTestimonials()
          .filter((t) => !programTestimonials.some((p) => p.id === t.id))
          .slice(0, 3 - programTestimonials.length),
      ];
  const faqs =
    getFAQsByProgramId(program.id).length > 0
      ? getFAQsByProgramId(program.id)
      : getGlobalFAQs();

  const durationLabel =
    program.type === "bootcamp"
      ? `${program.duration_weeks / 4} Bulan`
      : program.type === "intensive"
      ? "24 Sesi"
      : "16 Sesi";

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(program.discounted_price ?? program.price);

  const originalPrice = program.discounted_price
    ? new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(program.price)
    : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-slate-950">
        {/* ─── Hero ─────────────────────────────────────────────────────── */}
        <section className="relative pt-20 pb-0 bg-gray-50 dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800/60 overflow-hidden">
          {/* Background blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-200/40 dark:bg-blue-600/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-200/40 dark:bg-cyan-500/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(34,211,238,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 mb-8">
              <Link
                href="/"
                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="w-3 h-3" />
              <Link
                href="/programs"
                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Program
              </Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-gray-400 dark:text-gray-500 truncate max-w-[200px]">
                {program.title}
              </span>
            </nav>

            <div className="grid lg:grid-cols-[1fr_420px] gap-12 items-start">
              {/* Left */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span
                    className={`px-3 py-1 rounded-full border text-xs font-semibold ${typeBadgeClass[program.type]}`}
                  >
                    {PROGRAM_TYPE_LABEL[program.type]}
                  </span>
                  {category && (
                    <span className="px-3 py-1 rounded-full border border-gray-300 dark:border-slate-600 text-gray-600 dark:text-slate-400 text-xs font-semibold">
                      {category.name}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  {program.title}
                </h1>

                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl">
                  {program.short_description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-8">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-600 dark:text-cyan-500" />
                    <span>{durationLabel}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-cyan-600 dark:text-cyan-500" />
                    <span>{PROGRAM_LEVEL_LABEL[program.level]}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-600 dark:text-cyan-500" />
                    <span>Maks {program.max_enrollment} peserta</span>
                  </span>
                  {openSchedules.length > 0 && (
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-green-600 dark:text-green-500" />
                      <span className="text-green-600 dark:text-green-400">
                        {openSchedules.length} jadwal terbuka
                      </span>
                    </span>
                  )}
                </div>

                {/* Daftar CTA */}
                {openSchedules.length > 0 ? (
                  <a
                    href="https://haltev.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20"
                  >
                    Daftar Sekarang
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500 font-semibold text-sm cursor-not-allowed">
                    Kelas Penuh
                  </span>
                )}
              </div>

              {/* Video preview — desktop sidebar */}
              <div className="hidden lg:block mt-10">
                <VideoPreviewPlaceholder programTitle={program.title} />
              </div>
            </div>
          </div>
        </section>

        {/* ─── Mobile Video Preview ─────────────────────────────────────── */}
        <div className="lg:hidden px-4 pt-6 relative z-10">
          <VideoPreviewPlaceholder programTitle={program.title} />
        </div>

        {/* ─── Main Content ─────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

          {/* Description — narrow prose */}
          <section className="max-w-3xl">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Tentang Program
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
              {program.description}
            </p>
            {program.prerequisites && (
              <div className="mt-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
                <p className="text-amber-700 dark:text-amber-400 text-sm">
                  <span className="font-semibold">Prasyarat: </span>
                  {program.prerequisites}
                </p>
              </div>
            )}
          </section>

          {/* Outcomes — full width 3-col grid */}
          {program.outcomes.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Yang Akan Kamu Pelajari
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {program.outcomes.map((outcome, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800"
                  >
                    <div className="w-5 h-5 rounded-full bg-cyan-100 dark:bg-cyan-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-cyan-600 dark:text-cyan-500" />
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {outcome}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Features — 2-col centered */}
          {program.features.length > 0 && (
            <section className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Keunggulan Program
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {program.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800">
                    <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-green-600 dark:text-green-500" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Curriculum — wider centered */}
          {program.phases && program.phases.length > 0 && (
            <section className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Kurikulum & Fase Belajar
                </h2>
                <span className="text-sm text-gray-400 dark:text-gray-500">
                  {program.phases.length} fase
                </span>
              </div>
              <CurriculumAccordion phases={program.phases} />
              {program.syllabus_url && (
                <div className="flex justify-center mt-6">
                  <a
                    href={program.syllabus_url}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 font-medium text-sm hover:bg-blue-100 dark:hover:bg-blue-500/15 hover:border-blue-300 dark:hover:border-blue-500/30 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Silabus
                  </a>
                </div>
              )}
            </section>
          )}

          {/* Instructors — 2-col on large */}
          {instructors.length > 0 && (
            <section className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Instruktur
              </h2>
              <div className={`grid gap-4 ${instructors.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {instructors.map((ins) => (
                  <div
                    key={ins.id}
                    className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {ins.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-base">
                            {ins.name}
                          </h3>
                          <p className="text-cyan-600 dark:text-cyan-400 text-sm">{ins.title}</p>
                        </div>
                        {ins.linkedin_url && (
                          <a
                            href={ins.linkedin_url}
                            aria-label="LinkedIn"
                            className="text-gray-400 dark:text-gray-500 hover:text-blue-500 transition-colors flex-shrink-0"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
                        {ins.bio}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {ins.expertise.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-medium border border-cyan-200 dark:border-cyan-500/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Biaya Kelas — Weekday/Weekend pricing cards */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
              Biaya Kelas
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm text-center mb-10">
              Pilih jadwal yang paling sesuai dengan aktivitasmu
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Weekday Card */}
              <div className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-lg hover:shadow-cyan-500/5 hover:border-cyan-300 dark:hover:border-cyan-500/40 transition-all duration-300">
                {/* Header */}
                <div className="px-7 pt-7 pb-5 border-b border-gray-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold text-base">Weekday Course</span>
                    <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 text-xs font-medium">Senin – Jumat</span>
                  </div>
                  {originalPrice && (
                    <p className="text-gray-400 dark:text-gray-500 line-through text-base mb-1">
                      {originalPrice}
                    </p>
                  )}
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {formattedPrice}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Tersedia kelas pagi, siang & malam</p>
                </div>
                {/* Features */}
                <div className="flex-1 px-7 py-5">
                  <ul className="space-y-3">
                    {[
                      ...program.features.slice(0, 5),
                      "Online & offline class tersedia",
                      "Garansi mengulang sampai bisa",
                    ].map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                        <Check className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* CTA */}
                <div className="px-7 pb-7">
                  {openSchedules.length > 0 ? (
                    <a
                      href="https://haltev.id/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-md shadow-blue-500/20"
                    >
                      Pilih Kelas Weekday
                    </a>
                  ) : (
                    <span className="flex items-center justify-center w-full py-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500 font-semibold text-sm cursor-not-allowed">
                      Kelas Penuh
                    </span>
                  )}
                </div>
              </div>

              {/* Weekend Card */}
              <div className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 border-2 border-cyan-400 dark:border-cyan-500/60 overflow-hidden shadow-lg shadow-cyan-500/10 relative">
                {/* Header */}
                <div className="px-7 pt-7 pb-5 border-b border-cyan-100 dark:border-cyan-500/10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold text-base">Weekend Course</span>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-medium">Sabtu – Minggu</span>
                  </div>
                  {originalPrice && (
                    <p className="text-gray-400 dark:text-gray-500 line-through text-base mb-1">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Math.round(program.price * WEEKEND_SURCHARGE))}
                    </p>
                  )}
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Math.round((program.discounted_price ?? program.price) * WEEKEND_SURCHARGE))}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Tersedia kelas pagi, siang & malam</p>
                </div>
                {/* Features */}
                <div className="flex-1 px-7 py-5">
                  <ul className="space-y-3">
                    {[
                      ...program.features.slice(0, 5),
                      "Online & offline class tersedia",
                      "Garansi mengulang sampai bisa",
                    ].map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                        <Check className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* CTA */}
                <div className="px-7 pb-7">
                  {openSchedules.length > 0 ? (
                    <a
                      href="https://haltev.id/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-md shadow-blue-500/20"
                    >
                      Pilih Kelas Weekend
                    </a>
                  ) : (
                    <span className="flex items-center justify-center w-full py-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500 font-semibold text-sm cursor-not-allowed">
                      Kelas Penuh
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-6">
              * Harga dapat berbeda tergantung batch dan promo yang berlaku. Hubungi kami untuk info terkini.
            </p>
          </section>

          {/* Testimonials — 3-col full width */}
          {testimonials.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Kata Alumni
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="p-5 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 flex flex-col"
                  >
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-cyan-400/50 dark:text-cyan-500/30 mb-2" />
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 flex-1">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 mt-auto">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {t.author_name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-gray-900 dark:text-white font-semibold text-sm">
                          {t.author_name}
                        </p>
                        <p className="text-gray-500 dark:text-gray-500 text-xs">
                          {t.title} · {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FAQs — centered narrow */}
          {faqs.length > 0 && (
            <section className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Pertanyaan Umum
              </h2>
              <Accordion className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={faq.id}
                    value={i}
                    className="rounded-xl border border-gray-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 px-5"
                  >
                    <AccordionTrigger className="text-gray-800 dark:text-gray-200 font-medium text-sm hover:text-cyan-600 dark:hover:text-cyan-400 text-left py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {/* Consultation CTA */}
          <section className="max-w-2xl mx-auto text-center py-4">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-500/5 dark:to-blue-500/5 border border-cyan-100 dark:border-cyan-500/15">
              <MessageCircle className="w-10 h-10 text-cyan-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Masih bingung mau pilih kelas apa?
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 max-w-sm mx-auto">
                Tim konsultan kami siap bantu kamu menemukan program yang paling sesuai dengan tujuan karir dan latar belakangmu — gratis!
              </p>
              <Link
                href="/konsultasi"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20"
              >
                <MessageCircle className="w-4 h-4" />
                Konsultasi Gratis Sekarang
              </Link>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}

// ─── Video preview placeholder ─────────────────────────────────────────────

function VideoPreviewPlaceholder({ programTitle }: { programTitle: string }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-800 shadow-md">
      <div className="relative aspect-video bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
        <PlayCircle className="w-20 h-20 text-white/90" strokeWidth={1.5} />
      </div>
      <div className="px-5 py-3.5 bg-white dark:bg-slate-900">
        <p className="text-gray-700 dark:text-gray-300 text-sm font-medium truncate">
          Cuplikan Kelas — {programTitle}
        </p>
      </div>
    </div>
  );
}

