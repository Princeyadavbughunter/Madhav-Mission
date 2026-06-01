"use client";

import { motion } from "framer-motion";
import {
  Smile,
  Sparkles,
  Stethoscope,
  Bone,
  Baby,
  ShieldPlus,
  Crown,
  ArrowUpRight,
} from "lucide-react";

const FEATURED = {
  icon: Bone,
  title: "Dental Implants",
  desc: "Permanent, natural-looking tooth replacement using world-class implant systems. Single-tooth to full-mouth reconstruction.",
  price: "From ₹30,000",
  note: "No-cost EMI",
};

const SPECIALIZATIONS = [
  {
    icon: Crown,
    title: "Prosthodontics",
    desc: "Crowns, bridges, veneers and full-mouth rehab — by a qualified specialist.",
    tone: "ink",
  },
  {
    icon: Stethoscope,
    title: "Endodontics",
    desc: "Painless, single-sitting root canals with advanced rotary endodontics.",
    tone: "cream",
  },
  {
    icon: Smile,
    title: "Orthodontics",
    desc: "Traditional braces and clear aligners for perfectly straight teeth.",
    tone: "mint",
  },
];

const EXTRAS = [
  { icon: Sparkles, title: "Smile Makeover" },
  { icon: ShieldPlus, title: "Cleaning & Polishing" },
  { icon: Baby, title: "Kids Dentistry" },
];

const toneStyles: Record<string, string> = {
  ink: "bg-ink text-background border-ink",
  cream: "bg-cream text-foreground border-border",
  mint: "bg-mint/15 text-foreground border-mint/30",
};

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3">
              ● Services
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
              Everything your <em className="italic text-primary">smile</em> needs,{" "}
              under one roof.
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-md lg:text-right">
            Four core specializations and a full range of general services —
            quality-focused, painless, and built around you.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-4 sm:gap-5">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 lg:row-span-2 relative rounded-3xl bg-primary text-primary-foreground p-6 sm:p-8 lg:p-9 overflow-hidden min-h-[320px] sm:min-h-[380px] lg:min-h-[440px] group"
          >
            <div
              aria-hidden
              className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-primary-foreground/10 group-hover:scale-110 transition-transform duration-700"
            />
            <div
              aria-hidden
              className="absolute -left-6 -bottom-6 h-32 w-32 rounded-full bg-primary-foreground/5"
            />
            <div className="relative flex flex-col h-full">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
                <span className="h-1 w-1 rounded-full bg-primary-foreground" />
                Featured
              </div>
              <div className="mt-auto pt-10 sm:pt-12">
                <FEATURED.icon className="h-9 w-9 sm:h-10 sm:w-10 mb-4 sm:mb-5 opacity-90" />
                <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight">
                  {FEATURED.title}
                </h3>
                <p className="mt-3 sm:mt-4 text-primary-foreground/85 max-w-md leading-relaxed text-sm sm:text-base">
                  {FEATURED.desc}
                </p>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
                      Starting
                    </div>
                    <div className="font-display text-3xl">{FEATURED.price}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">
                      {FEATURED.note}
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-primary-foreground text-primary pl-4 pr-1.5 py-1.5 text-sm font-semibold"
                  >
                    Enquire
                    <span className="grid place-items-center h-7 w-7 rounded-full bg-primary text-primary-foreground">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:rotate-45" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          {SPECIALIZATIONS.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 + i * 0.05 }}
              className={`lg:col-span-2 rounded-3xl border p-6 min-h-[200px] flex flex-col justify-between hover:scale-[1.02] transition-transform ${toneStyles[s.tone]}`}
            >
              <div className="flex items-start justify-between">
                <s.icon className="h-7 w-7" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-70">
                  Specialty
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl leading-tight">
                  {s.title}
                </h3>
                <p className="text-[13px] mt-2 opacity-80 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.article>
          ))}

          {EXTRAS.map((e, i) => (
            <motion.article
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.04 }}
              className="lg:col-span-2 rounded-2xl border border-border bg-card p-5 flex items-center gap-4 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-secondary text-primary shrink-0">
                <e.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-sm leading-tight">{e.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
