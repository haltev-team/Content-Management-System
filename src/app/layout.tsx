import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/public/shared/ScrollToTop";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HALTEV — Platform IT Learning #1 Indonesia",
  description: "Kuasai skill digital dan AI bersama HALTEV. Program Bootcamp, Kursus Reguler, dan Intensif untuk karir teknologi impianmu.",
  icons: {
    icon: "/img/Logo-Transparan-50x50px.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Runs before paint — prevents theme flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t?t==='dark':true)})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100" suppressHydrationWarning>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
