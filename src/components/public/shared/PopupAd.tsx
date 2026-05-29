"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function PopupAd() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-[340px] max-w-[90vw] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
          aria-label="Tutup iklan"
        >
          <X size={18} />
        </button>

        {/* Ad content */}
        <div className="bg-white">
          {/* Image area 340×256 — ganti div ini dengan <Image> dari designer */}
          <div className="w-full h-64 bg-gradient-to-br from-blue-700 via-blue-500 to-indigo-500 flex items-center justify-center text-white/40 text-xs tracking-widest uppercase">
            340 × 256 px
          </div>

          {/* CTA */}
          <div className="px-6 py-5 text-center">
            <button
              onClick={() => setOpen(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors text-sm tracking-wide"
            >
              Lihat Program →
            </button>
            <button
              onClick={() => setOpen(false)}
              className="mt-3 text-xs text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
            >
              Tidak, terima kasih
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
