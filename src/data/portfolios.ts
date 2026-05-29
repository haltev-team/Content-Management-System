export interface Portfolio {
  id: string;
  student_name: string;
  program: string;
  project_title: string;
  description: string;
  tech_stack: string[];
  image_seed: string;
  live_url?: string;
}

export const portfolios: Portfolio[] = [
  {
    id: "port-1",
    student_name: "Rizky Aditya",
    program: "AI Fullstack Website Bootcamp",
    project_title: "AI-Powered E-Commerce Platform",
    description: "Platform e-commerce dengan rekomendasi produk berbasis AI dan chatbot customer service.",
    tech_stack: ["Next.js", "OpenAI", "PostgreSQL", "Tailwind"],
    image_seed: "ecommerce-ai",
    live_url: "#",
  },
  {
    id: "port-2",
    student_name: "Sari Indah",
    program: "AI Digital Marketing Bootcamp",
    project_title: "Dashboard Analytics Marketing",
    description: "Dashboard real-time untuk monitoring performa kampanye digital dengan prediksi AI.",
    tech_stack: ["React", "Python", "Tableau", "Meta API"],
    image_seed: "dashboard-marketing",
    live_url: "#",
  },
  {
    id: "port-3",
    student_name: "Budi Santoso",
    program: "AI Machine Learning Bootcamp",
    project_title: "Sistem Deteksi Fraud Perbankan",
    description: "Model ML untuk mendeteksi transaksi mencurigakan dengan akurasi 97% pada data real.",
    tech_stack: ["Python", "Scikit-learn", "XGBoost", "FastAPI"],
    image_seed: "fraud-detection",
  },
  {
    id: "port-4",
    student_name: "Anisa Rahma",
    program: "AI Fullstack Android Bootcamp",
    project_title: "Aplikasi Kesehatan Mental",
    description: "Aplikasi Android dengan fitur mood tracking, jurnal harian, dan konsultasi AI.",
    tech_stack: ["React Native", "Firebase", "OpenAI", "Expo"],
    image_seed: "mental-health-app",
    live_url: "#",
  },
  {
    id: "port-5",
    student_name: "Denny Kurniawan",
    program: "Modern Cyber Security",
    project_title: "Vulnerability Scanner Tool",
    description: "Tool otomatis untuk scanning keamanan web dan menghasilkan laporan penetration testing.",
    tech_stack: ["Python", "Nmap", "Burp Suite", "Docker"],
    image_seed: "security-scanner",
  },
  {
    id: "port-6",
    student_name: "Fitri Handayani",
    program: "AI Web & Mobile Bootcamp",
    project_title: "Platform Edukasi Interaktif",
    description: "Platform belajar online dengan quiz adaptif berbasis AI dan progress tracking real-time.",
    tech_stack: ["Next.js", "React Native", "Node.js", "MongoDB"],
    image_seed: "edu-platform",
    live_url: "#",
  },
];
