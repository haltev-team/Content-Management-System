import { Instructor } from "@/types";

export const instructors: Instructor[] = [
  {
    id: "ins-1",
    name: "Ahmad Fauzi",
    title: "Senior Data Scientist & AI Engineer",
    bio: "10+ tahun pengalaman di bidang data science dan machine learning. Mantan principal data scientist di salah satu unicorn Indonesia. Aktif berkontribusi di komunitas open-source AI.",
    linkedin_url: "#",
    is_active: true,
    expertise: ["Machine Learning", "Deep Learning", "Python", "TensorFlow", "MLOps"],
  },
  {
    id: "ins-2",
    name: "Desi Ratnasari",
    title: "Digital Marketing Director & AI Strategist",
    bio: "8 tahun membangun kampanye digital untuk brand-brand besar Asia Tenggara. Spesialis dalam performance marketing dan AI-powered marketing automation.",
    linkedin_url: "#",
    is_active: true,
    expertise: ["SEO/SEM", "Meta Ads", "Marketing Automation", "Google Analytics", "AI Tools"],
  },
  {
    id: "ins-3",
    name: "Reza Habibi",
    title: "Principal Fullstack Engineer",
    bio: "Ex-engineer di Gojek dan Tokopedia. 9 tahun membangun sistem skala besar dengan Next.js, Node.js, dan cloud infrastructure. Mentor aktif di komunitas developer Indonesia.",
    linkedin_url: "#",
    is_active: true,
    expertise: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AWS"],
  },
  {
    id: "ins-4",
    name: "Lia Putri",
    title: "ML Engineer & AI Researcher",
    bio: "Lulus S2 Computer Science dari ITS dengan spesialisasi NLP dan Computer Vision. 5 tahun pengalaman building AI products di startup teknologi dan perusahaan riset.",
    linkedin_url: "#",
    is_active: true,
    expertise: ["NLP", "Computer Vision", "PyTorch", "Hugging Face", "LLM Fine-tuning"],
  },
  {
    id: "ins-5",
    name: "Bagas Kurniawan",
    title: "Senior Mobile Developer",
    bio: "7 tahun mengembangkan aplikasi mobile yang telah diunduh jutaan pengguna. Spesialis React Native dan Flutter dengan pengalaman di fintech dan e-commerce.",
    linkedin_url: "#",
    is_active: true,
    expertise: ["React Native", "Flutter", "Firebase", "TypeScript", "App Store Optimization"],
  },
  {
    id: "ins-6",
    name: "Farhan Maulana",
    title: "Cybersecurity Expert & Ethical Hacker",
    bio: "Certified ethical hacker (CEH) dengan pengalaman 8 tahun sebagai penetration tester. Pernah bekerja untuk institusi keuangan dan pemerintah dalam mengaudit keamanan sistem.",
    linkedin_url: "#",
    is_active: true,
    expertise: ["Penetration Testing", "OWASP", "Kali Linux", "Burp Suite", "Security Auditing"],
  },
];

export function getInstructorById(id: string): Instructor | undefined {
  return instructors.find((i) => i.id === id);
}

export function getInstructorsByIds(ids: string[]): Instructor[] {
  return instructors.filter((i) => ids.includes(i.id) && i.is_active);
}
