import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Clock,
  Users,
  BarChart2,
  Calendar,
  MapPin,
  Download,
  MessageCircle,
  ChevronRight,
  Star,
  Award,
  ExternalLink,
  Quote,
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
import { getTestimonialsByProgramId, getFeaturedTestimonials } from "@/data/testimonials";
import { getFAQsByProgramId, getGlobalFAQs } from "@/data/faqs";
import { getCategoryById } from "@/data/categories";
import {
  PROGRAM_TYPE_LABEL,
  PROGRAM_LEVEL_LABEL,
  SCHEDULE_FORMAT_LABEL,
  Program,
} from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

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
  const openSchedules = schedules.filter((s) => s.is_open);
  const testimonials =
    getTestimonialsByProgramId(program.id).length > 0
      ? getTestimonialsByProgramId(program.id)
      : getFeaturedTestimonials().slice(0, 3);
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

  const discountPercent = program.discounted_price
    ? Math.round(((program.price - program.discounted_price) / program.price) * 100)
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

            <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">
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
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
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
              </div>

              {/* Enrollment Card — desktop */}
              <div className="hidden lg:block">
                <EnrollCard
                  formattedPrice={formattedPrice}
                  originalPrice={originalPrice}
                  discountPercent={discountPercent}
                  programTitle={program.title}
                  openCount={openSchedules.length}
                  syllabusUrl={program.syllabus_url}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── Mobile Enroll Card ────────────────────────────────────────── */}
        <div className="lg:hidden px-4 pt-6 relative z-10">
          <EnrollCard
            formattedPrice={formattedPrice}
            originalPrice={originalPrice}
            discountPercent={discountPercent}
            programTitle={program.title}
            openCount={openSchedules.length}
            syllabusUrl={program.syllabus_url}
          />
        </div>

        {/* ─── Main Content ─────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl space-y-16">

            {/* Description */}
            <section>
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

            {/* Outcomes */}
            {program.outcomes.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Yang Akan Kamu Pelajari
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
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

            {/* Features */}
            {program.features.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Keunggulan Program
                </h2>
                <ul className="space-y-3">
                  {program.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-600 dark:text-green-500" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Curriculum */}
            {program.phases && program.phases.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Kurikulum & Fase Belajar
                </h2>
                <div className="space-y-4">
                  {program.phases.map((phase) => (
                    <div
                      key={phase.phase}
                      className="relative pl-10 before:absolute before:left-3.5 before:top-10 before:w-0.5 before:bottom-0 before:bg-gray-200 dark:before:bg-slate-800 last:before:hidden"
                    >
                      <div className="absolute left-0 top-0 w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {phase.phase}
                      </div>
                      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-500/30 transition-colors">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-base">
                          Phase {phase.phase}: {phase.title}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                          {phase.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {phase.topics.map((topic) => (
                            <span
                              key={topic}
                              className="px-2.5 py-1 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-400 text-xs font-medium border border-gray-200 dark:border-transparent"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Instructors */}
            {instructors.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Instruktur
                </h2>
                <div className="space-y-4">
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

            {/* Schedules */}
            {schedules.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Jadwal Kelas
                </h2>
                <div className="space-y-4">
                  {schedules.map((sch) => {
                    const seatsLeft = sch.seats_total - sch.seats_filled;
                    const seatsPercent = Math.round((sch.seats_filled / sch.seats_total) * 100);

                    return (
                      <div
                        key={sch.id}
                        className={`p-5 rounded-2xl border transition-colors ${
                          sch.is_open
                            ? "bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800"
                            : "bg-gray-50 dark:bg-slate-900/50 border-gray-200 dark:border-slate-800/50 opacity-70"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                                {sch.title}
                              </h3>
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                  sch.is_open
                                    ? "bg-green-100 dark:bg-green-500/15 text-green-700 dark:text-green-400"
                                    : "bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-400"
                                }`}
                              >
                                {sch.is_open ? "Terbuka" : "Penuh"}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {new Date(sch.start_date).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}{" "}
                                —{" "}
                                {new Date(sch.end_date).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {sch.location}
                              </span>
                              <span className="capitalize">{SCHEDULE_FORMAT_LABEL[sch.format]}</span>
                            </div>
                          </div>
                          {sch.is_open && (
                            <Link
                              href="/daftar"
                              className="flex-shrink-0 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                            >
                              Daftar
                            </Link>
                          )}
                        </div>

                        {/* Seat bar */}
                        <div>
                          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                            <span>{sch.seats_filled}/{sch.seats_total} kursi terisi</span>
                            <span className={seatsLeft <= 5 ? "text-red-500 font-semibold" : ""}>
                              {seatsLeft > 0 ? `${seatsLeft} kursi tersisa` : "Penuh"}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                seatsPercent >= 90
                                  ? "bg-red-500"
                                  : seatsPercent >= 70
                                  ? "bg-amber-500"
                                  : "bg-gradient-to-r from-cyan-500 to-blue-600"
                              }`}
                              style={{ width: `${seatsPercent}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1.5">
                            Pendaftaran ditutup:{" "}
                            {new Date(sch.registration_deadline).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Testimonials */}
            {testimonials.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Kata Alumni
                </h2>
                <div className="space-y-4">
                  {testimonials.slice(0, 3).map((t) => (
                    <div
                      key={t.id}
                      className="p-5 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800"
                    >
                      <div className="flex items-center gap-0.5 mb-3">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-cyan-400/50 dark:text-cyan-500/30 mb-2" />
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                        "{t.quote}"
                      </p>
                      <div className="flex items-center gap-3">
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

            {/* FAQs */}
            {faqs.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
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

            {/* Bottom CTA */}
            <section className="p-8 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 dark:from-slate-900 dark:to-slate-800 border border-gray-200 dark:border-slate-700 text-center">
              <Award className="w-10 h-10 text-cyan-600 dark:text-cyan-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Siap Memulai Perjalanan Belajarmu?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 max-w-md mx-auto">
                Daftarkan diri sekarang dan dapatkan konsultasi gratis dengan tim kami untuk
                menentukan jalur belajar terbaik.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/daftar"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20"
                >
                  Daftar Sekarang
                </Link>
                <Link
                  href="/konsultasi"
                  className="px-6 py-3 rounded-xl border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:border-cyan-500 hover:text-cyan-600 dark:hover:border-cyan-500/50 dark:hover:text-cyan-400 transition-colors"
                >
                  Konsultasi Gratis
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

// ─── Enrollment card ──────────────────────────────────────────────────────────

function EnrollCard({
  formattedPrice,
  originalPrice,
  discountPercent,
  programTitle,
  openCount,
  syllabusUrl,
}: {
  formattedPrice: string;
  originalPrice: string | null;
  discountPercent: number | null;
  programTitle: string;
  openCount: number;
  syllabusUrl?: string;
}) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-xl shadow-black/5 dark:shadow-black/40 p-6 sticky top-20">
      {/* Price */}
      <div className="mb-5">
        <div className="flex items-baseline gap-3 mb-1">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            {formattedPrice}
          </span>
          {discountPercent && (
            <span className="px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-500/15 text-red-600 dark:text-red-400 text-xs font-bold">
              -{discountPercent}%
            </span>
          )}
        </div>
        {originalPrice && (
          <p className="text-gray-400 dark:text-gray-500 text-sm line-through">{originalPrice}</p>
        )}
        {openCount > 0 && (
          <p className="text-green-600 dark:text-green-400 text-xs mt-1.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
            {openCount} jadwal terbuka
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="space-y-3 mb-5">
        <Link
          href="/daftar"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20"
        >
          Daftar Sekarang
        </Link>
        <Link
          href="/konsultasi"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-medium text-sm hover:border-cyan-500 hover:text-cyan-600 dark:hover:border-cyan-500/50 dark:hover:text-cyan-400 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Konsultasi Gratis
        </Link>
        {syllabusUrl && (
          <a
            href={syllabusUrl}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400 font-medium text-sm hover:border-gray-300 dark:hover:border-slate-500 hover:text-gray-800 dark:hover:text-gray-300 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Silabus
          </a>
        )}
      </div>

      {/* Key info */}
      <div className="pt-5 border-t border-gray-100 dark:border-slate-800 space-y-2.5 text-sm">
        <p className="text-gray-600 dark:text-gray-400 flex items-start gap-2">
          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
          Sertifikat kelulusan HALTEV
        </p>
        <p className="text-gray-600 dark:text-gray-400 flex items-start gap-2">
          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
          Akses rekaman seumur hidup
        </p>
        <p className="text-gray-600 dark:text-gray-400 flex items-start gap-2">
          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
          Career support & job placement
        </p>
        <p className="text-gray-600 dark:text-gray-400 flex items-start gap-2">
          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
          Akses komunitas alumni aktif
        </p>
      </div>
    </div>
  );
}
