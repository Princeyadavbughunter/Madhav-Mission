"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How much does a dental implant cost at Om Sai Dental?",
    a: "Our dental implants start at ₹30,000 per tooth, which includes the implant fixture, abutment and crown. The final cost depends on the implant brand, bone condition and complexity of the case. We offer free consultation to give you an exact, transparent quote.",
  },
  {
    q: "Do you offer no-cost EMI options?",
    a: "Yes — we offer no-cost EMI plans so you can split the treatment cost into easy monthly instalments without paying any interest. This makes quality dental care accessible to everyone.",
  },
  {
    q: "Is dental implant surgery painful?",
    a: "Not at all. Dental implants are placed under local anaesthesia, so you won't feel any pain during the procedure. Most patients report it's far more comfortable than they expected, with minimal discomfort after the procedure.",
  },
  {
    q: "Can root canal treatment be done in a single sitting?",
    a: "Yes. With our advanced rotary endodontic equipment, most root canal cases can be completed in a single, painless sitting — saving you time and multiple visits.",
  },
  {
    q: "What are your clinic timings?",
    a: "We are open Monday through Sunday from 10:30 AM to 8:00 PM. Walk-ins are welcome, but we recommend booking an appointment to avoid wait times.",
  },
  {
    q: "Do you treat children?",
    a: "Yes — we offer gentle, friendly dental care for children including cleanings, fillings, fluoride treatments and orthodontic evaluations. Dr. Aanchal is very patient with kids.",
  },
  {
    q: "What dental specializations are offered?",
    a: "We offer four core specializations under one roof: Prosthodontics (crowns, bridges, full-mouth rehab), Implantology (dental implants), Endodontics (root canals) and Orthodontics (braces and aligners).",
  },
  {
    q: "How do I book an appointment?",
    a: "You can book directly by calling +91 70097 65037, filling out the contact form on this page, or visiting our clinic at 143/9 Gaushala Road, Kishangarh, Vasant Kunj, New Delhi.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            <HelpCircle className="h-4 w-4" />
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Everything you need to know before your visit.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-primary/40 bg-primary/5"
                    : "border-border bg-card hover:border-primary/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-base sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`grid place-items-center h-8 w-8 rounded-full shrink-0 transition-colors ${
                      isOpen
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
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
