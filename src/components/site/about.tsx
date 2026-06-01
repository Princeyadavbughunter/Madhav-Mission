"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "12+", label: "Years of clinical experience" },
  { value: "1,000+", label: "Happy smiling patients" },
  { value: "4", label: "Specializations under one roof" },
  { value: "4.9★", label: "Rated by our patients" },
];

const PROMISES = [
  {
    n: "01",
    title: "Specialist-led, always",
    desc: "Every treatment planned and delivered by a qualified Prosthodontist & Implantologist — never delegated.",
  },
  {
    n: "02",
    title: "Quality you can trust",
    desc: "World-class implant systems, premium materials, and no compromises — ever.",
  },
  {
    n: "03",
    title: "Transparent pricing",
    desc: "Honest treatment plans with upfront pricing and no-cost EMI options.",
  },
  {
    n: "04",
    title: "Painless, gentle care",
    desc: "Modern anaesthesia and gentle techniques so every visit is comfortable.",
  },
];

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-32 bg-ink text-background relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
              ● Why Om Sai
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
              Care that&apos;s{" "}
              <em className="italic text-primary">obsessively</em> thoughtful.
            </h2>
            <p className="mt-5 sm:mt-6 text-background/70 text-base sm:text-lg leading-relaxed max-w-md">
              Every detail — from your first visit to your final smile —
              designed with intention, by a specialist who truly cares.
            </p>

            <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-px bg-background/15 rounded-2xl overflow-hidden border border-background/15">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="bg-ink p-4 sm:p-5"
                >
                  <div className="font-display text-3xl sm:text-4xl lg:text-5xl text-primary leading-none">
                    {s.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-background/65 mt-2 leading-snug">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
            {PROMISES.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative rounded-2xl border border-background/15 bg-background/[0.04] hover:bg-background/[0.07] p-5 sm:p-7 lg:p-8 transition-colors"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="font-display text-2xl sm:text-3xl lg:text-4xl text-primary leading-none shrink-0 mt-1">
                    {p.n}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl lg:text-3xl leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-background/65 mt-1.5 sm:mt-2 leading-relaxed text-sm sm:text-[15px]">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
