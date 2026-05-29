"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Moon, Sun, BookOpen, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  bootcampItems,
  kursusCategories,
  businessItems,
  sertifikasiItems,
  belajarMandiriItems,
  NavItem,
} from "@/data/nav";

function useTheme() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const isDark = stored ? stored === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return { dark, toggle };
}

function SimpleDropdown({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<NavItem>(items[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.16 }}
      className="absolute top-full left-0 mt-2 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/60 shadow-2xl shadow-black/10 dark:shadow-black/50 z-50 overflow-hidden flex"
      style={{ minWidth: 520 }}
    >
      <div className="w-52 flex-shrink-0 border-r border-gray-100 dark:border-slate-800 py-3">
        {items.map((item) => {
          const isActive = active.href === item.href;
          return (
            <button
              key={item.href}
              onMouseEnter={() => setActive(item)}
              className={`w-full text-left flex items-center justify-between px-4 py-2.5 text-sm transition-all duration-150 ${
                isActive
                  ? "text-cyan-600 dark:text-cyan-400 font-semibold bg-cyan-50 dark:bg-slate-800"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800/50"
              }`}
            >
              {item.label}
              <ArrowRight
                className={`w-3.5 h-3.5 flex-shrink-0 transition-opacity ${
                  isActive ? "opacity-100 text-cyan-500" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex-1 p-5 flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.href}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.15 }}
          >
            <p className="text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">
              {active.label}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              {active.description}
            </p>
            <Link
              href={active.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors group"
            >
              Pelajari lebih lanjut
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function DropdownMenu({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<NavItem>(items[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.16 }}
      className="absolute top-full left-0 mt-2 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/60 shadow-2xl shadow-black/10 dark:shadow-black/50 z-50 overflow-hidden flex"
      style={{ minWidth: 520 }}
    >
      <div className="w-52 flex-shrink-0 border-r border-gray-100 dark:border-slate-800 py-3">
        {items.map((item) => {
          const isActive = active.href === item.href;
          return (
            <button
              key={item.href}
              onMouseEnter={() => setActive(item)}
              className={`w-full text-left flex items-center justify-between px-4 py-2.5 text-sm transition-all duration-150 ${
                isActive
                  ? "text-cyan-600 dark:text-cyan-400 font-semibold bg-cyan-50 dark:bg-slate-800"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800/50"
              }`}
            >
              {item.label}
              <ArrowRight
                className={`w-3.5 h-3.5 flex-shrink-0 transition-opacity ${
                  isActive ? "opacity-100 text-cyan-500" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex-1 p-5 flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.href}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.15 }}
          >
            <p className="text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">
              {active.label}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              {active.description}
            </p>
            <Link
              href={active.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors group"
            >
              Pelajari lebih lanjut
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function MegaMenu() {
  const [activeCategory, setActiveCategory] = useState(kursusCategories[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18 }}
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/60 shadow-2xl shadow-black/10 dark:shadow-black/50 z-50 overflow-hidden flex"
    >
      <div className="w-[240px] flex-shrink-0 border-r border-gray-100 dark:border-slate-800 py-3">
        {kursusCategories.map((cat) => {
          const isActive = activeCategory.category === cat.category;
          return (
            <button
              key={cat.category}
              onMouseEnter={() => setActiveCategory(cat)}
              onClick={() => setActiveCategory(cat)}
              className={`w-full text-left flex items-center justify-between px-5 py-3 text-sm transition-all duration-150 ${
                isActive
                  ? "text-cyan-600 dark:text-cyan-400 font-semibold bg-cyan-50 dark:bg-slate-800"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800/50"
              }`}
            >
              {cat.category}
              <ArrowRight
                className={`w-3.5 h-3.5 flex-shrink-0 transition-opacity ${
                  isActive ? "opacity-100 text-cyan-500" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex-1 p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.category}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.15 }}
          >
            <p className="text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">
              {activeCategory.category}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">
              {activeCategory.description}
            </p>
            <div className="space-y-1">
              {activeCategory.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {item.label}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 dark:text-slate-600 group-hover:text-cyan-500 flex-shrink-0 ml-3 transition-all group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function NavDropdownItem({
  label,
  href,
  children,
}: {
  label: string;
  href?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center gap-0.5 py-2">
        {href ? (
          <Link
            href={href}
            className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            {label}
          </Link>
        ) : (
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{label}</span>
        )}
        <button
          onClick={() => setOpen((p) => !p)}
          className="p-0.5 text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <AnimatePresence>{open && children}</AnimatePresence>
    </div>
  );
}

function MobileAccordion({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center justify-between w-full py-3 text-sm font-medium text-gray-800 dark:text-gray-200"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden pl-4"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMegaAccordion() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center justify-between w-full py-3 text-sm font-medium text-gray-800 dark:text-gray-200"
      >
        Program Kursus Unggulan
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden pl-4"
          >
            {kursusCategories.map((cat) => (
              <div key={cat.category} className="mb-3">
                <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-wider mb-1">
                  {cat.category}
                </p>
                {cat.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-800/60 shadow-sm shadow-black/5 dark:shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <BookOpen className="w-6 h-6 text-cyan-500" />
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              HALTEV
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <NavDropdownItem label="Bootcamp" href="/programs?type=bootcamp">
              <DropdownMenu items={bootcampItems} />
            </NavDropdownItem>
            <NavDropdownItem label="Program Kursus Unggulan" href="/programs?type=reguler">
              <MegaMenu />
            </NavDropdownItem>
            <NavDropdownItem label="Business Solution">
              <SimpleDropdown items={businessItems} />
            </NavDropdownItem>
            <NavDropdownItem label="Sertifikasi">
              <SimpleDropdown items={sertifikasiItems} />
            </NavDropdownItem>
            <NavDropdownItem label="Belajar Mandiri">
              <SimpleDropdown items={belajarMandiriItems} />
            </NavDropdownItem>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors py-2"
            >
              Tentang Kami
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="#"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-blue-500/20"
            >
              Daftar Sekarang
            </Link>

            <button
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-gray-200 dark:border-slate-800/60"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 divide-y divide-gray-100 dark:divide-slate-800">
              <MobileAccordion label="Bootcamp" items={bootcampItems} />
              <MobileMegaAccordion />
              <MobileAccordion label="Business Solution" items={businessItems} />
              <MobileAccordion label="Sertifikasi" items={sertifikasiItems} />
              <MobileAccordion label="Belajar Mandiri" items={belajarMandiriItems} />
              <Link
                href="/about"
                className="block py-3 text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Tentang Kami
              </Link>
              <div className="pt-4">
                <Link
                  href="#"
                  className="block w-full text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold"
                >
                  Daftar Sekarang
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
