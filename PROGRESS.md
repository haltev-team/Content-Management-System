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
