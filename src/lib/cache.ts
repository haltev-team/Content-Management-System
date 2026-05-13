export const TAGS = {
  programs: "programs",
  categories: "categories",
  schedules: "schedules",
  instructors: "instructors",
  promotions: "promotions",
  certifications: "certifications",
  testimonials: "testimonials",
  faqs: "faqs",
  partners: "partners",
  locations: "locations",
  services: "services",
  pages: "pages",
  media: "media",
  settings: "settings",
  leads: "leads",
  inquiries: "inquiries",
  newsletter: "newsletter",
} as const;

export type CacheTag = (typeof TAGS)[keyof typeof TAGS];
