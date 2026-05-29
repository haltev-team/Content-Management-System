import Link from "next/link";
import { BookOpen, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const navLinks = {
  "Tentang HALTEV": [
    { label: "Tentang Kami", href: "/about" },
    { label: "Karir", href: "#" },
    { label: "Admissions", href: "#" },
    { label: "Beasiswa Gratis", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Blog & Artikel", href: "#" },
    { label: "Kebijakan Privasi", href: "#" },
  ],
  Program: [
    { label: "Bootcamp", href: "/programs?type=bootcamp" },
    { label: "Kursus Reguler", href: "/programs?type=reguler" },
    { label: "Kursus Intensif", href: "/programs?type=intensive" },
    { label: "Belajar Mandiri", href: "/belajar-mandiri/video" },
    { label: "Sertifikasi BNSP", href: "/sertifikasi/bnsp" },
    { label: "Sertifikasi Internasional", href: "/sertifikasi/internasional" },
  ],
  "Business Solution": [
    { label: "AI for Corporate", href: "/business/corporate-training" },
    { label: "Digital Services", href: "/business/digital-services" },
    { label: "Hiring Partner", href: "/business/hiring-partner" },
    { label: "CSR Program", href: "/business/csr" },
  ],
};

const headquarters = {
  name: "Headquarter",
  address: "South Quarter Dome Tower A Lt. 16, Jl. R.A. Kartini Kav. 8, Cilandak, Jakarta Selatan, DKI Jakarta 12430",
  mapsUrl: "#",
};

const offices = [
  {
    name: "Grand Galaxy",
    address: "Jl. Boulevard Raya Blok RSA, No.30, Grand Galaxy City, Bekasi Selatan, Kota Bekasi, Jawa Barat 17147",
    mapsUrl: "#",
  },
  {
    name: "Bintara",
    address: "Jl. Bintara IV No.01 RT.005/RW.003, Bintara Jaya, Bekasi Barat, Kota Bekasi, Jawa Barat 17134",
    mapsUrl: "#",
  },
  {
    name: "Cikarang",
    address: "Jl. Mandala No. B28/H6, Lippo Cikarang, Cikarang Selatan, Kab. Bekasi, Jawa Barat",
    mapsUrl: "#",
  },
  {
    name: "Summarecon Bekasi",
    address: "Jl. Boulevard Raya Selatan Blok UA-25, Ruko Emerald Summarecon Bekasi, Kec. Bekasi Utara, Kota Bks, Jawa Barat 17743",
    mapsUrl: "#",
  },
  {
    name: "Cakung",
    address: "Jl. Raya Bekasi KM 25, Ruko KIKI Blok B.29, Ujung Menteng, Cakung, Jakarta Timur",
    mapsUrl: "#",
  },
];

const socials = [
  { label: "YT", title: "YouTube", href: "#" },
  { label: "IG", title: "Instagram", href: "#" },
  { label: "FB", title: "Facebook", href: "#" },
  { label: "in", title: "LinkedIn", href: "#" },
  { label: "X", title: "Twitter/X", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Brand + Contact */}
          <div className="lg:col-span-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-3">
              <BookOpen className="w-6 h-6 text-cyan-500" />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                HALTEV
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-1 font-medium">
              PT. HALTEV MEDIA INOVASI
            </p>
            <p className="text-slate-500 text-xs leading-relaxed mb-6">
              Platform IT Learning terpercaya di Indonesia. Membantu kamu menguasai teknologi dan memulai karir digital impianmu.
            </p>

            <div className="space-y-2.5 mb-6">
              <a
                href="mailto:admin@haltev.id"
                className="flex items-center gap-2.5 text-slate-400 hover:text-cyan-400 text-xs transition-colors group"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-500/70 flex-shrink-0" />
                admin@haltev.id
              </a>
              <a
                href="tel:+622150670787"
                className="flex items-center gap-2.5 text-slate-400 hover:text-cyan-400 text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-500/70 flex-shrink-0" />
                (021) 5067-0787
              </a>
              <a
                href="tel:+6281878008728"
                className="flex items-center gap-2.5 text-slate-400 hover:text-cyan-400 text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-500/70 flex-shrink-0" />
                0878-0087-2728
              </a>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ label, title, href }) => (
                <a
                  key={title}
                  href={href}
                  aria-label={title}
                  title={title}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-cyan-400 hover:bg-slate-700 transition-colors text-[10px] font-bold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(navLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">
                  {heading}
                </h4>
                <ul className="space-y-2.5">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-slate-400 hover:text-cyan-400 text-xs transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Locations */}
          <div className="lg:col-span-4">
            {/* HQ */}
            <div className="mb-6">
              <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
                Headquarter
              </h4>
              <a
                href={headquarters.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2 text-slate-400 hover:text-cyan-400 text-xs leading-relaxed transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-cyan-500/70 flex-shrink-0 mt-0.5" />
                <span>{headquarters.address}</span>
                <ExternalLink className="w-3 h-3 flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Office & Training Center */}
            <div>
              <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
                Office & Training Center
              </h4>
              <div className="space-y-3">
                {offices.map((office) => (
                  <a
                    key={office.name}
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2 text-slate-400 hover:text-cyan-400 text-xs leading-relaxed transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-cyan-500/70 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-300 font-medium group-hover:text-cyan-400 transition-colors">
                        {office.name}
                      </span>
                      <br />
                      <span className="text-slate-500">{office.address}</span>
                    </div>
                    <ExternalLink className="w-3 h-3 flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} PT. HALTEV MEDIA INOVASI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Syarat & Ketentuan
            </Link>
            <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
