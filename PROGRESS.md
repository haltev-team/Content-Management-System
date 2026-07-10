# HALTEV Website — Progress Log

## 29 Mei 2026

---

### ✅ Popup Ads (Homepage)
- Buat komponen `PopupAd.tsx` — muncul 0.8 detik setelah homepage load
- Design: gradient biru, overlay semi-transparan + blur
- Tombol close: X pojok kanan atas + link "Tidak, terima kasih"
- Layout Opsi B: area gambar `340 × 256px` di atas + CTA tombol di bawah
- Siap swap gambar dari designer (ganti `<div>` placeholder dengan `<Image>`)

---

### ✅ Navbar
- **Dropdown Bootcamp & Program Kursus Unggulan:** label bisa diklik → navigasi ke `/programs?type=bootcamp` dan `/programs?type=reguler`
- **Chevron** terpisah dari label — hover tetap buka dropdown
- **Business Solution, Sertifikasi, Belajar Mandiri:** pakai `SimpleDropdown` (dua panel: list kiri + deskripsi kanan, tanpa "Pelajari lebih lanjut" yang rusak)
- **Semua href** di `nav.ts` diupdate ke route yang benar berdasarkan slug program
- **Deskripsi panel** dipindah ke posisi `justify-start` (tidak center vertikal)

---

### ✅ Program Card (Homepage & Programs Page)
- Tambah foto dummy dari `picsum.photos` (seed per program, konsisten)
- Tambah kapasitas kelas: `{seats_filled}/{seats_total} peserta` dari data schedule
- Fallback ke `Maks {max_enrollment}` kalau tidak ada schedule open
- Tinggi foto card: `h-60` (240px)
- **Spek foto untuk designer: 360 × 240px**

---

### ✅ Homepage Sections (Urutan Baru)
```
Navbar
Hero
ProgramSearch         ← "Temukan Program yang Tepat Untukmu"
ProgramShowcase       ← Featured programs saja (is_featured: true)
TrustedCompanies
WhyChooseUs           ← Baru: 6 alasan pilih HALTEV
GallerySection        ← Baru: Carousel foto suasana belajar (auto-slide)
PortfolioSection      ← Baru: Karya nyata murid HALTEV
Testimonials
FAQ
Footer
ScrollToTop
```

---

### ✅ WhyChooseUs Section
- 6 kartu alasan: Mentor Praktisi, Kurikulum AI, Jaminan Karir, Sertifikat, Jadwal Fleksibel, Komunitas
- Animasi `whileInView` saat scroll
- Posisi: setelah TrustedCompanies, sebelum Gallery

---

### ✅ Gallery Section (Suasana Belajar)
- Carousel auto-slide tiap 3.5 detik
- Pause saat hover
- 3 foto tampil sekaligus, slide smooth kiri-kanan
- Tombol prev/next + dot indicator (aktif = pill shape)
- Foto dari Unsplash — tema edukasi (kelas, mentoring, coding, demo day, wisuda)
- Total 8 foto

---

### ✅ Portfolio Section (Karya Murid)
- 6 kartu project alumni
- Data di `src/data/portfolios.ts` — siap swap data asli
- Tiap kartu: foto project dummy, nama program, judul, deskripsi, tech stack badges, foto muka murid
- Foto muka dari `randomuser.me` (gender sesuai nama)
- Tombol external link untuk live project URL

---

### ✅ Testimonials
- Foto muka alumni dari `randomuser.me` (ganti initial letter avatar)
- Gender disesuaikan per alumni

---

### ✅ Footer (Redesign)
- Background dark `slate-950` (selalu gelap)
- **Brand:** logo, tagline PT. HALTEV MEDIA INOVASI, email, 2 nomor telepon, social media
- **3 kolom link:** Tentang HALTEV, Program, Business Solution
- **Headquarter:** South Quarter Jakarta Selatan + dummy Maps link
- **5 Office & Training Center:**
  - Grand Galaxy
  - Bintara
  - Cikarang
  - Summarecon Bekasi
  - Cakung
- Hover tiap lokasi → muncul icon eksternal Maps
- Bottom bar: copyright + Kebijakan Privasi, Syarat & Ketentuan, Sitemap

---

### ✅ Halaman Kosong (Placeholder)
Halaman dibuat dengan tampilan "sedang dalam pengembangan":
- `/business/corporate-training`
- `/business/digital-services`
- `/business/hiring-partner`
- `/business/csr`
- `/sertifikasi/bnsp`
- `/sertifikasi/internasional`
- `/belajar-mandiri/video`
- `/belajar-mandiri/ebook`
- `/belajar-mandiri/projects`
- `/belajar-mandiri/komunitas`

---

### ✅ Bug Fixes
- **Back navigation blank:** fix `viewport={{ once: false }}` di ProgramShowcase & Testimonials — framer-motion tidak stuck di `opacity: 0` saat back dari halaman lain
- **Hero blank on back:** hapus `initial={{ opacity: 0 }}` — konten selalu visible
- **Nav 404:** semua href di navbar yang belum ada halaman diganti `#`
- **Footer links 404:** semua link belum ada halaman diganti `#`

---

### ✅ Scroll To Top
- Tombol muncul setelah scroll 400px
- Posisi: pojok kanan bawah, fixed
- Animasi fade + scale masuk/keluar
- Design: gradient cyan-biru, shadow
- Dipasang di root `layout.tsx` → aktif di semua halaman

---

### ✅ Halaman Tentang Kami (`/about`)
- Link di navbar desktop (paling kanan), mobile menu, dan footer
- **Hero:** teks + 1 foto group besar dengan label overlay
- **Stats:** animasi hitung dari 0 → target saat section masuk viewport (10.000+, 50+, 95%, 200+) — komponen `AnimatedStats.tsx`
- **Visi & Misi:** full-width tanpa foto
  - Card Visi (gradient cyan) + card Misi (putih) sejajar
  - 3 kartu Values di bawah (Berorientasi Hasil, Transparan, Komunitas)
- **Timeline "Dari Mimpi ke Kenyataan":** full-width tanpa foto, animasi per milestone
  - Garis vertikal tumbuh dari atas saat scroll
  - Tiap milestone slide masuk dari kiri + dot pop spring
  - Komponen `TimelineSection.tsx`
- **CTA:** foto background fullwidth + overlay gradient biru gelap

---

### 📦 External Domains (next.config.ts)
| Domain | Kegunaan |
|---|---|
| `picsum.photos` | Foto dummy program card & gallery |
| `randomuser.me` | Foto muka alumni & murid portfolio |
| `images.unsplash.com` | Foto edukasi carousel gallery |

---

### 🗂 File Baru Dibuat
| File | Keterangan |
|---|---|
| `src/components/public/shared/PopupAd.tsx` | Popup iklan homepage |
| `src/components/public/shared/WhyChooseUs.tsx` | Section kenapa pilih HALTEV |
| `src/components/public/shared/GallerySection.tsx` | Carousel foto suasana belajar |
| `src/components/public/shared/PortfolioSection.tsx` | Section karya murid |
| `src/components/public/shared/ScrollToTop.tsx` | Tombol scroll ke atas |
| `src/data/portfolios.ts` | Data dummy portfolio murid |
| `src/app/(public)/business/*/page.tsx` | 4 halaman Business Solution |
| `src/app/(public)/sertifikasi/*/page.tsx` | 2 halaman Sertifikasi |
| `src/app/(public)/belajar-mandiri/*/page.tsx` | 4 halaman Belajar Mandiri |
| `src/app/(public)/about/page.tsx` | Halaman Tentang Kami |
| `src/components/public/shared/AnimatedStats.tsx` | Counter animasi stats |
| `src/components/public/shared/TimelineSection.tsx` | Timeline animasi perjalanan |

---

---

### ✅ Animasi Scroll (Reveal Component)
- Buat komponen `Reveal.tsx` — wrapper ringan framer-motion (`opacity + y/x translate`, 0.4s ease-out)
- Dipasang di: halaman About (hero, visi/misi cards, values, CTA), halaman Programs (hero text), semua 10 halaman placeholder
- Animasi `viewport={{ once: false }}` — muncul lagi kalau scroll balik ke atas
- Arah animasi berbeda per elemen: `left`, `right`, `up` dengan stagger delay

---

### ✅ Fix Misi Bullets (Tentang Kami)
- Ganti `→` arrow span menjadi `<ul className="list-disc list-inside marker:text-cyan-500">`
- Bullet rapi dan sejajar, warna cyan sesuai tema

---

### ✅ Search Kelas Program (`/programs`)
- Tambah search bar di atas filter dropdown (input full-width, icon kaca pembesar, tombol ✕ clear)
- Search param `q` di URL — debounce 350ms, tidak reload per keystroke
- Filter berdasarkan `title` + `short_description` (case-insensitive)
- Kombinasi dengan filter type/level/category/audience
- Hasil count berubah: `"X program untuk "query""`

---

### ✅ Status Badge Kelas (Program Card)
- Tiap card kini punya badge status di pojok kiri bawah foto:
  - 🟢 **Buka Pendaftaran** — `is_open: true` + masih ada kursi
  - 🔵 **Sedang Berjalan** — batch sudah mulai, belum selesai
  - 🟠 **Kelas Penuh** — `is_open: true` tapi semua kursi penuh
  - ⚫ **Ditutup** — tidak ada jadwal aktif
- Badge punya dot `animate-pulse`
- Helper `getProgramStatus()` ditambah ke `src/data/schedules.ts`

---

### ✅ Kurikulum Accordion Animasi (`/programs/[slug]`)
- Buat komponen `CurriculumAccordion.tsx` — klik fase untuk expand/collapse
- Animasi: tinggi `height: 0 → auto` smooth (framer-motion AnimatePresence), chevron rotate 180°
- Saat aktif: nomor fase jadi gradient cyan-blue, judul cyan
- Topik muncul stagger per item
- Hanya 1 fase terbuka sekaligus

---

### ✅ Learning Journey Ditambah ke Semua Program
Program yang sebelumnya tidak punya `phases` kini sudah dilengkapi (masing-masing 4 fase):
| Program | Topik Utama |
|---|---|
| Data Science & AI — Beginner | Python → EDA → Visualisasi → ML Intro |
| Modern Cyber Security | Networking → Threats → Pentest → Defensive |
| AI Web & Mobile Bootcamp | React → Next.js → React Native → Deploy |
| Smart AI Coding for Kids | Scratch → Game → Python → Showcase |
| AI Game Development | Unity → Game Design → 3D+AI → Publish |
| Digital Marketing Intensive | Research → Paid Ads → SEO/Content → Analytics |
| AI Based Quality Assurance | Manual Testing → Automation → API/Perf → CI/CD |

---

### ✅ Layout Halaman Slug Diperbaiki
- Hapus wrapper `max-w-3xl` tunggal yang bikin semua konten ke kiri dan ada ruang kosong
- Tiap section punya lebar sendiri:
  - Tentang Program: `max-w-3xl` (kiri, prose)
  - Yang Akan Kamu Pelajari: full width, **3-col grid**
  - Keunggulan Program: `max-w-4xl` centered, **2-col grid**
  - Kurikulum: `max-w-4xl` centered
  - Instruktur: `max-w-4xl`, **2-col** kalau > 1 instruktur
  - Jadwal Kelas: full width, **2-col grid** kalau > 1 jadwal
  - Kata Alumni: full width, **3-col grid** — selalu 3 (diisi dari featured kalau kurang)
  - FAQ: `max-w-3xl` centered
- Semua heading section di-center biar balance

---

### ✅ Tombol Konsultasi Gratis
- Sebelumnya: border tipis transparan, kurang keliatan
- Sekarang: solid `bg-white dark:bg-slate-800` + border jelas (di atas bg terang), atau `bg-white/15` semi-transparan (di atas bg gelap)
- Ditambah icon `MessageCircle` di semua tombol Konsultasi Gratis
- Update di 5 lokasi: Hero, About (hero + CTA), slug (EnrollCard + bottom CTA)

---

### 📝 TODO / Belum Selesai
- [ ] Ganti foto placeholder popup ads dengan desain dari designer (340 × 256px)
- [ ] Ganti foto dummy program card dengan foto asli (360 × 240px)
- [ ] Ganti foto portfolio dengan screenshot project asli
- [ ] Ganti foto muka alumni & murid dengan foto asli
- [ ] Update Google Maps link semua cabang (sekarang masih `#`)
- [x] Buat halaman: About ✅
- [ ] Buat halaman: Karir, Admissions, Beasiswa, Blog, Privacy, Terms
- [ ] Buat halaman: Daftar, Konsultasi, Kontak
- [ ] Tambah data portfolio murid asli di `portfolios.ts`
- [ ] Integrasi backend (Supabase/PostgreSQL) setelah frontend selesai
