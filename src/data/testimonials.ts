import { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    author_name: "Rizky Pratama",
    title: "Junior Data Analyst",
    company: "Tokopedia",
    quote:
      "Bootcamp Data Science di HALTEV benar-benar mengubah karir saya. Dalam 6 bulan saya berhasil mendapatkan pekerjaan pertama sebagai Data Analyst dengan gaji 2x lebih tinggi dari pekerjaan sebelumnya.",
    rating: 5,
    program_id: "prog-3",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-2",
    author_name: "Sari Dewi",
    title: "Frontend Developer",
    company: "Gojek",
    quote:
      "Instruktur HALTEV sangat sabar dan profesional. Materi yang diajarkan up-to-date dan langsung bisa dipraktikkan di dunia kerja. Proyek portofolio saya yang dibuat di bootcamp menjadi daya tarik utama saat interview.",
    rating: 5,
    program_id: "prog-2",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-3",
    author_name: "Budi Santoso",
    title: "Digital Marketing Specialist",
    company: "Shopee",
    quote:
      "Program digital marketing HALTEV sangat komprehensif. Saya belajar dari strategi konten sampai paid ads dengan pendekatan berbasis AI. ROI kampanye saya meningkat 3x setelah menerapkan ilmu yang didapat.",
    rating: 5,
    program_id: "prog-1",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-4",
    author_name: "Annisa Rahma",
    title: "Android Developer",
    company: "Traveloka",
    quote:
      "Dari nol pengetahuan programming, kini saya jadi Android Developer profesional. HALTEV benar-benar mempersiapkan saya untuk dunia kerja — bukan hanya teori, tapi langsung praktek membangun app nyata.",
    rating: 5,
    program_id: "prog-4",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-5",
    author_name: "Dimas Arya",
    title: "Cybersecurity Analyst",
    company: "Bank BCA",
    quote:
      "Kelas Cyber Security HALTEV sangat praktikal. Saya langsung bisa menerapkan ilmu yang didapat untuk melindungi sistem perusahaan. Instrukturnya adalah ethical hacker beneran, bukan hanya pengajar.",
    rating: 5,
    program_id: "prog-6",
    is_featured: false,
    is_published: true,
  },
  {
    id: "t-6",
    author_name: "Maya Kusuma",
    title: "Fullstack Engineer",
    company: "Bukalapak",
    quote:
      "Bootcamp fullstack HALTEV melebihi ekspektasi saya. Kurikulum terus diperbarui dan instruktur selalu memberikan feedback yang membangun. 2 bulan setelah lulus, saya sudah dapat offer dari Bukalapak.",
    rating: 5,
    program_id: "prog-2",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-7",
    author_name: "Arif Rahman",
    title: "ML Engineer",
    company: "Grab",
    quote:
      "Kurikulum ML HALTEV sangat solid. Dari statistik dasar sampai deploy model ke production, semua diajarkan dengan pendekatan hands-on. Saya langsung bisa apply ke pekerjaan setelah lulus.",
    rating: 5,
    program_id: "prog-3",
    is_featured: true,
    is_published: true,
  },
];

export function getFeaturedTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.is_featured && t.is_published);
}

export function getTestimonialsByProgramId(programId: string): Testimonial[] {
  return testimonials.filter((t) => t.program_id === programId && t.is_published);
}
