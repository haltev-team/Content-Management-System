import Link from "next/link";
import { BookOpen, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Program: [
    { label: "Bootcamp", href: "/programs?type=bootcamp" },
    { label: "Kursus Reguler", href: "/programs?type=reguler" },
    { label: "Kursus Intensif", href: "/programs?type=intensive" },
    { label: "Belajar Mandiri", href: "/belajar-mandiri" },
    { label: "Private 1 on 1", href: "/programs/private" },
  ],
  Perusahaan: [
    { label: "Tentang Kami", href: "/about" },
    { label: "Karir", href: "/karir" },
    { label: "Blog", href: "/blog" },
    { label: "Press Kit", href: "/press" },
    { label: "Hubungi Kami", href: "/contact" },
  ],
  "Business Solution": [
    { label: "AI for Corporate", href: "/business/corporate-training" },
    { label: "Digital Services", href: "/business/digital-services" },
    { label: "Hiring Partner", href: "/business/hiring-partner" },
    { label: "CSR Program", href: "/business/csr" },
    { label: "School & Campus", href: "/programs/school-campus" },
  ],
};

const socials = [
  { label: "YT", title: "YouTube", href: "#" },
  { label: "X", title: "Twitter/X", href: "#" },
  { label: "FB", title: "Facebook", href: "#" },
  { label: "IG", title: "Instagram", href: "#" },
  { label: "in", title: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <BookOpen className="w-6 h-6 text-cyan-500" />
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                HALTEV
              </span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Platform IT Learning terpercaya di Indonesia. Membantu kamu menguasai teknologi dan
              memulai karir digital impianmu.
            </p>

            <div className="space-y-2 mb-6">
              <a
                href="mailto:hello@haltev.id"
                className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" /> hello@haltev.id
              </a>
              <a
                href="tel:+6281234567890"
                className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" /> +62 812-3456-7890
              </a>
              <p className="flex items-start gap-2 text-gray-500 dark:text-gray-400 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" /> Jakarta, Indonesia
              </p>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ label, title, href }) => (
                <a
                  key={title}
                  href={href}
                  aria-label={title}
                  title={title}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-200 dark:bg-slate-800 text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-gray-300 dark:hover:bg-slate-700 transition-colors text-xs font-bold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 dark:text-gray-500 text-xs">
            © {new Date().getFullYear()} HALTEV. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 text-xs transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 text-xs transition-colors"
            >
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
