"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "How much does a dental implant cost?",
    a: "Implants start at ₹30,000 per tooth — including the fixture, abutment and crown. Final cost depends on brand, bone condition and case complexity. Free consultation gives you an exact, transparent quote.",
  },
  {
    q: "Do you offer no-cost EMI?",
    a: "Yes — split treatment cost into easy monthly instalments with zero interest. Quality care, made accessible.",
  },
  {
    q: "Is implant surgery painful?",
    a: "Not at all. Placed under local anaesthesia, most patients report it’s far more comfortable than expected, with minimal post-op discomfort.",
  },
  {
    q: "Can root canal be done in a single sitting?",
    a: "Yes. With advanced rotary endodontic equipment, most root canals are completed in a single, painless sitting.",
  },
  {
    q: "What are your clinic timings?",
    a: "Open Monday through Sunday, 10:30 AM to 8:00 PM. Walk-ins welcome — booking recommended to avoid wait times.",
  },
  {
    q: "Do you treat children?",
    a: "Yes — gentle, friendly dental care for children including cleanings, fillings, fluoride, and orthodontic evaluations.",
  },
  {
    q: "What specializations are offered?",
    a: "Four under one roof: Prosthodontics, Implantology, Endodontics (RCT), and Orthodontics (braces & aligners).",
  },
  {
    q: "How do I book?",
    a: "Call +91 70097 65037, use the contact form below, or visit us at 143/9 Gaushala Road, Kishangarh, Vasant Kunj.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-32 bg-cream/30">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3">
            ● Frequently asked
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
            Quick <em className="italic text-primary">answers.</em>
          </h2>
          <p className="mt-3 sm:mt-4 text-muted-foreground text-base sm:text-lg">
            Everything you need to know before your visit.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {FAQS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-primary/30 bg-card shadow-sm"
                    : "border-border bg-card/50 hover:bg-card hover:border-border"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-3 sm:gap-4 p-4 sm:p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg sm:text-xl lg:text-2xl leading-tight">
                    {item.q}
                  </span>
                  <span
                    className={`grid place-items-center h-9 w-9 rounded-full shrink-0 transition-colors ${
                      isOpen
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-5 sm:pb-6 text-muted-foreground leading-relaxed text-sm sm:text-[15px] max-w-3xl">
                    {item.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
