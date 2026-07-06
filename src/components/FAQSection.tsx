'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  benefit: string;
}

const faqs: FAQItem[] = [
  // ── Implant FAQs ──
  {
    question: "What are dental implants and are they permanent?",
    answer:
      "Dental implants are titanium posts that act as permanent roots for replacement teeth. They fuse with your jawbone, making them the most stable, natural-looking and lifelong solution for missing teeth.",
    benefit: "Regain your natural smile and bite for a lifetime.",
  },
  {
    question: "What is immediate loading — 'fixed teeth in 3 days'?",
    answer:
      "Immediate-loading implants let us place your implants and fit functional fixed teeth within a few days, instead of waiting several months. With CBCT-guided planning, suitable patients can walk in with missing teeth and walk out with a confident, fixed smile.",
    benefit: "Get fixed teeth in as little as 3 days, not months.",
  },
  {
    question: "Is the dental implant procedure painful?",
    answer:
      "No. Treatment is carried out under local anaesthesia, and for anxious patients we offer sedation dentistry so the entire procedure is calm and completely painless. Most patients find it more comfortable than a simple extraction.",
    benefit: "Painless, sedation-assisted treatment from start to finish.",
  },
  {
    question: "How much do dental implants cost at Madhav Mission?",
    answer:
      "Our dental implants start at just ₹15,000 — one of the most affordable rates in Kolhapur without any compromise on quality. We also offer No-Cost EMI options so you can spread the investment conveniently. Every case is assessed individually and you'll receive a clear, transparent quote before any treatment begins.",
    benefit: "World-class implants at Kolhapur's most affordable pricing.",
  },

  // ── Aligners / Invisalign FAQs ──
  {
    question: "What are Invisalign aligners and how do they work?",
    answer:
      "Invisalign aligners are custom-made, clear plastic trays that gradually shift your teeth into the correct position. As a certified Invisalign Partner, Dr. Ashutosh Deshpande uses 3D digital scanning to design your complete smile transformation — no metal wires, no brackets, just a series of nearly invisible trays you change every 1–2 weeks.",
    benefit: "Straighten your teeth discreetly — no one will even notice.",
  },
  {
    question: "How long does Invisalign treatment take?",
    answer:
      "Treatment duration depends on the complexity of your case. Mild corrections can be completed in as little as 6 months, while more comprehensive smile transformations typically take 12 to 18 months. Dr. Deshpande will give you a clear timeline after your initial digital scan and smile assessment.",
    benefit: "A straighter, confident smile — often in under a year.",
  },
  {
    question: "Are Invisalign aligners comfortable and suitable for adults?",
    answer:
      "Yes! Invisalign aligners are smooth, comfortable and removable — you can eat, drink and brush normally. They are ideal for working professionals and adults who want effective orthodontic treatment without the look of traditional braces. Since each tray is custom-fitted using digital impressions, the fit is precise and the experience is far more comfortable than metal braces.",
    benefit: "Comfortable, removable, and virtually invisible — perfect for adults.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-16 md:py-24 px-4 md:px-8 overflow-hidden" id="faq">
      {/* decorative blob */}
      <div aria-hidden className="pointer-events-none absolute -top-10 right-0 w-80 h-80 rounded-full blur-3xl opacity-20"
           style={{ background: 'radial-gradient(circle, var(--accent-pink) 0%, transparent 70%)' }} />
      <div aria-hidden className="pointer-events-none absolute bottom-0 -left-10 w-96 h-96 rounded-full blur-3xl opacity-20"
           style={{ background: 'radial-gradient(circle, var(--brand-teal) 0%, transparent 70%)' }} />

      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 badge-pink px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4"
          >
            <Sparkles size={12} />
            <span>Got Questions? We Have Answers</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900 leading-tight">
            Common <span className="text-gradient-logo">Questions</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base md:text-lg font-light">
            Empowering your decision with transparent information and clinical insights.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`group transition-all duration-300 rounded-2xl border bg-white/90 backdrop-blur-sm ${
                openIndex === index
                ? 'border-[var(--accent-pink)]/20 depth-stack'
                : 'border-gray-100 hover:border-[var(--brand-teal)]/30 shadow-sm'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                className="w-full p-5 md:p-6 text-left flex justify-between items-center focus:outline-none"
              >
                <span className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${
                  openIndex === index ? 'text-[var(--brand-teal-deep)]' : 'text-gray-800'
                }`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 ml-4 w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                  openIndex === index
                  ? 'bg-gradient-to-br from-[var(--accent-pink)] to-[var(--brand-teal)] border-transparent text-white rotate-90 shadow-md'
                  : 'bg-gray-50 border-gray-100 text-gray-400 group-hover:border-[var(--brand-teal)]/30 group-hover:text-[var(--brand-teal-deep)]'
                }`}>
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-5 pb-6 md:px-6 md:pb-8 pt-0">
                      <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--brand-teal)]/30 to-transparent mb-6" />

                      <div className="space-y-4">
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                          {faq.answer}
                        </p>
                        <p className="text-[var(--brand-teal-deep)] text-base font-medium leading-relaxed italic border-l-2 border-[var(--accent-pink)] pl-4">
                          &quot;{faq.benefit}&quot;
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 text-xs">
            Still have questions? <a href="tel:9922018080" className="text-[var(--accent-pink)] font-bold underline hover:text-[var(--accent-pink-dark)] transition-colors">Contact our specialists</a>.
          </p>
        </div>
      </div>
    </section>
  );
}