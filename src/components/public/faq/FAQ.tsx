import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionTitle from "@/components/public/shared/SectionTitle";
import { getGlobalFAQs } from "@/data/faqs";

export default function FAQ() {
  const faqs = getGlobalFAQs();

  return (
    <section className="bg-gray-50 dark:bg-slate-900 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="FAQ"
          title="Pertanyaan yang Sering"
          highlight="Ditanyakan"
        />

        <Accordion className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.id}
              value={i}
              className="rounded-xl border border-gray-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/50 px-5"
            >
              <AccordionTrigger className="text-gray-800 dark:text-gray-200 font-medium text-sm hover:text-cyan-600 dark:hover:text-cyan-400 text-left py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
