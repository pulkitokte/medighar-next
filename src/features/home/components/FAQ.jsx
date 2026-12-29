import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import SectionHeading from "@/features/home/components/SectionHeading.jsx";
import { cn } from "@/shared/lib/cn.js";
import { FAQS } from "@/data/home/faqs.js";

function FAQItem({ faq, isOpen, onToggle, id }) {
  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border transition-colors duration-200",
        isOpen
          ? "border-emerald-200 bg-emerald-50/50 shadow-md shadow-emerald-900/5"
          : "border-slate-200 bg-white shadow-sm",
      )}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          // The panel is removed from the DOM while collapsed, so only point at it
          // while it exists.
          aria-controls={isOpen ? panelId : undefined}
          onClick={onToggle}
          className={cn(
            "flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 sm:px-6 sm:py-5",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-600",
            isOpen
              ? "rounded-t-2xl hover:bg-emerald-50"
              : "rounded-2xl hover:bg-slate-50",
          )}
        >
          <span className="text-base font-medium leading-snug text-slate-900 sm:text-lg">
            {faq.question}
          </span>
          <span
            className={cn(
              "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
              isOpen ? "bg-emerald-100" : "bg-slate-100",
            )}
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none [:root[data-reduced-motion=true]_&]:transition-none",
                isOpen ? "rotate-180 text-emerald-700" : "text-slate-600",
              )}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="mx-5 max-w-2xl border-t border-emerald-100 pb-6 pt-4 text-sm leading-relaxed text-slate-600 sm:mx-6 sm:text-base sm:leading-7">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <Section paddingY="py-20 sm:py-28" className="bg-white">
      <Container className="flex flex-col items-center gap-12 sm:gap-14">
        <SectionHeading
          id="faq"
          title="Frequently Asked Questions"
          subtitle="Answers to common questions about how Medighar works."
        />

        <div className="flex w-full max-w-3xl flex-col gap-3 sm:gap-4">
          {FAQS.map((faq, index) => (
            <FAQItem
              key={faq.question}
              id={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default FAQ;
