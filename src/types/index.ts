// === Enum types (match DB schema exactly) ===
export type ProgramType = "bootcamp" | "reguler" | "intensive" | "certification";
export type ProgramLevel = "beginner" | "intermediate" | "advanced";
export type AudienceType = "kids" | "professional" | "corporate";
export type ScheduleType = "class" | "exam";
export type ScheduleFormat = "full_day" | "night" | "weekend" | "self_paced";

// === Display label maps ===
export const PROGRAM_TYPE_LABEL: Record<ProgramType, string> = {
  bootcamp: "Bootcamp",
  reguler: "Kursus Reguler",
  intensive: "Kursus Intensif",
  certification: "Sertifikasi",
};

export const PROGRAM_LEVEL_LABEL: Record<ProgramLevel, string> = {
  beginner: "Pemula",
  intermediate: "Menengah",
  advanced: "Lanjutan",
};

export const AUDIENCE_LABEL: Record<AudienceType, string> = {
  kids: "Anak-anak",
  professional: "Profesional",
  corporate: "Korporat",
};

export const SCHEDULE_FORMAT_LABEL: Record<ScheduleFormat, string> = {
  full_day: "Full Day",
  night: "Malam",
  weekend: "Weekend",
  self_paced: "Self-Paced",
};

// === Entities ===

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon_url?: string;
  sort_order: number;
}

export interface ProgramPhase {
  phase: number;
  title: string;
  description: string;
  topics: string[];
}

export interface Program {
  id: string;
  type: ProgramType;
  title: string;
  slug: string;
  description: string;
  short_description: string;
  thumbnail_url: string;
  duration_weeks: number;
  price: number;
  discounted_price?: number;
  level: ProgramLevel;
  audience: AudienceType;
  category_id: string;
  is_featured: boolean;
  is_published: boolean;
  syllabus_url?: string;
  prerequisites?: string;
  max_enrollment: number;
  features: string[];
  outcomes: string[];
  instructor_ids: string[];
  phases?: ProgramPhase[];
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  photo_url?: string;
  linkedin_url?: string;
  is_active: boolean;
  expertise: string[];
}

export interface Schedule {
  id: string;
  program_id: string;
  type: ScheduleType;
  format: ScheduleFormat;
  title: string;
  location: string;
  start_date: string;
  end_date: string;
  registration_deadline: string;
  seats_total: number;
  seats_filled: number;
  is_open: boolean;
}

export interface Testimonial {
  id: string;
  author_name: string;
  title: string;
  company: string;
  author_photo_url?: string;
  quote: string;
  rating: number;
  program_id?: string;
  is_featured: boolean;
  is_published: boolean;
}

export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url?: string;
  sort_order: number;
  is_active: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  program_id?: string;
  sort_order: number;
  is_published: boolean;
}

export interface CertificationTrack {
  id: string;
  name: string;
  slug: string;
  level: string;
  description: string;
  issuing_body: string;
  badge_url?: string;
  program_id?: string;
  competencies: string[];
}
