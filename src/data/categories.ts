import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "cat-1",
    name: "Data Science & AI",
    slug: "data-science-ai",
    description: "Kuasai analisis data, machine learning, dan AI engineering dari fondasi hingga level profesional siap kerja.",
    sort_order: 1,
  },
  {
    id: "cat-2",
    name: "AI-Driven Software Engineering",
    slug: "software-engineering",
    description: "Bangun aplikasi web, mobile, dan infrastruktur cloud dengan standar industri dan bantuan AI modern.",
    sort_order: 2,
  },
  {
    id: "cat-3",
    name: "Digital Marketing with AI",
    slug: "digital-marketing",
    description: "Strategi pemasaran digital modern berbasis data dan AI — dari SEO hingga marketing automation.",
    sort_order: 3,
  },
  {
    id: "cat-4",
    name: "Modern Cyber Security",
    slug: "cyber-security",
    description: "Pelajari keamanan siber dari dasar hingga ethical hacking dan penetration testing di era ancaman modern.",
    sort_order: 4,
  },
  {
    id: "cat-5",
    name: "AI Based Quality Assurance",
    slug: "quality-assurance",
    description: "Jadi QA Engineer profesional dengan skill automation testing dan AI-assisted pipeline yang diakui industri.",
    sort_order: 5,
  },
  {
    id: "cat-6",
    name: "AI-Integrated Game Development",
    slug: "game-development",
    description: "Desain dan kembangkan game modern dengan Unity dan integrasi AI untuk pasar global.",
    sort_order: 6,
  },
  {
    id: "cat-7",
    name: "Microsoft Office & AI Tools",
    slug: "ms-office",
    description: "Kuasai produktivitas kerja modern dengan Office 365, Copilot, dan AI tools terkini.",
    sort_order: 7,
  },
  {
    id: "cat-8",
    name: "Smart AI Coding for Kids",
    slug: "kids-coding",
    description: "Program coding seru untuk anak usia 8–16 tahun dengan pendekatan visual, game, dan proyek kreatif.",
    sort_order: 8,
  },
  {
    id: "cat-9",
    name: "Fundamentals Program",
    slug: "fundamentals",
    description: "Dasar-dasar teknologi dan pemrograman untuk pemula yang ingin memulai perjalanan digital mereka.",
    sort_order: 9,
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
