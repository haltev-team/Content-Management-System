import { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "Berapa lama durasi kelas di HALTEV?",
    answer:
      "Kursus Reguler berlangsung sekitar 16 sesi (~4 bulan), Kursus Intensif 24 sesi (~6 bulan), sedangkan Bootcamp berlangsung selama 6 bulan penuh dengan jadwal yang lebih padat dan terstruktur.",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "faq-2",
    question: "Apakah tersedia kelas online dan offline?",
    answer:
      "Ya, HALTEV menyediakan kelas dalam format online (live via Zoom/Google Meet), offline (di kantor HALTEV Jakarta), maupun hybrid sesuai program yang dipilih.",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "faq-3",
    question: "Apakah ada sertifikat setelah lulus?",
    answer:
      "Ya. Setiap peserta yang menyelesaikan program akan mendapatkan sertifikat kelulusan dari HALTEV. Tersedia juga jalur sertifikasi nasional (BNSP) dan internasional untuk program tertentu.",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "faq-4",
    question: "Bagaimana sistem pembayaran di HALTEV?",
    answer:
      "Pembayaran dapat dilakukan secara penuh atau cicilan. Kami juga bekerja sama dengan beberapa lembaga keuangan untuk kemudahan cicilan 0% tanpa bunga.",
    sort_order: 4,
    is_published: true,
  },
  {
    id: "faq-5",
    question: "Apakah ada dukungan karir setelah lulus?",
    answer:
      "Ya. HALTEV memiliki program Career Support termasuk CV review, mock interview, job placement assistance, dan akses ke jaringan hiring partner kami yang terus berkembang.",
    sort_order: 5,
    is_published: true,
  },
  {
    id: "faq-6",
    question: "Siapa yang mengajar di HALTEV?",
    answer:
      "Semua instruktur HALTEV adalah praktisi aktif di industri teknologi dengan pengalaman minimal 5 tahun di bidangnya masing-masing — bukan hanya akademisi.",
    sort_order: 6,
    is_published: true,
  },
  {
    id: "faq-7",
    question: "Apakah saya perlu memiliki background IT untuk mendaftar?",
    answer:
      "Tidak harus. Banyak program kami dimulai dari level Pemula yang tidak memerlukan pengalaman sebelumnya. Konsultasikan kebutuhan belajarmu dengan tim kami secara gratis.",
    sort_order: 7,
    is_published: true,
  },
  {
    id: "faq-8",
    question: "Apakah ada program untuk anak-anak?",
    answer:
      "Ya, kami punya program Smart AI Coding for Kids yang dirancang khusus untuk anak usia 8–16 tahun. Metode belajar menyenangkan dengan pendekatan visual, game, dan proyek kreatif.",
    sort_order: 8,
    is_published: true,
  },
];

export function getFAQsByProgramId(programId: string): FAQ[] {
  return faqs.filter((f) => f.program_id === programId && f.is_published);
}

export function getGlobalFAQs(): FAQ[] {
  return faqs.filter((f) => !f.program_id && f.is_published);
}
