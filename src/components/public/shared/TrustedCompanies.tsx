import SectionTitle from "./SectionTitle";
import { partners } from "@/data/partners";

export default function TrustedCompanies() {
  const activePartners = partners.filter((p) => p.is_active).slice(0, 12);

  return (
    <section className="bg-gray-50 dark:bg-slate-900 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Mitra Kami"
          title="Dipercaya oleh"
          highlight="Perusahaan Terkemuka"
          subtitle="Alumni HALTEV kini berkarir di perusahaan teknologi dan korporasi terkemuka di Indonesia dan Asia Tenggara."
        />

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {activePartners.map((partner) => (
            <div
              key={partner.id}
              className="flex items-center justify-center h-16 rounded-xl bg-white dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700/50 hover:border-cyan-300 dark:hover:border-cyan-500/30 hover:shadow-sm transition-all duration-200 px-3 group"
            >
              <span className="text-gray-500 dark:text-gray-400 text-sm font-semibold text-center leading-tight group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
