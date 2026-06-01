"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Phone,
  Star,
  ShieldCheck,
  Sparkles,
  IndianRupee,
} from "lucide-react";
import { Marquee } from "@/components/site/marquee";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 90% 0%, oklch(0.92 0.07 218 / 0.55) 0%, transparent 60%), radial-gradient(35% 40% at 0% 100%, oklch(0.92 0.13 130 / 0.30) 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 backdrop-blur px-3 py-1.5 text-[11px] font-medium text-foreground/80 uppercase tracking-[0.16em]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
          Now accepting new patients
        </motion.div>

        <div className="mt-7 grid lg:grid-cols-12 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col gap-7"
          >
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] leading-[0.95] sm:leading-[0.92] tracking-tight text-balance">
              The smile you&apos;ll{" "}
              <em className="italic text-primary">love</em>, made here.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed text-pretty">
              Specialist-led dental care in Vasant Kunj, New Delhi. Implants,
              crowns, root canals & smile design — by{" "}
              <span className="text-foreground font-medium">
                Dr. Aanchal Gupta
              </span>
              , Prosthodontist & Implantologist.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background pl-5 pr-2 py-2 text-sm font-semibold hover:bg-primary transition-colors"
              >
                Book free consultation
                <span className="grid place-items-center h-8 w-8 rounded-full bg-background text-foreground">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </span>
              </a>
              <a
                href="tel:+917009765037"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                +91 70097 65037
              </a>
            </div>

            <div className="flex items-center gap-5 pt-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-foreground text-foreground" />
                  ))}
                </div>
                <span className="text-sm font-medium">4.9</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">1,000+</span>{" "}
                happy patients
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-6 grid-rows-6 gap-3 sm:gap-4 min-h-[360px] sm:min-h-[440px] lg:min-h-[560px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="col-span-6 row-span-4 relative rounded-2xl overflow-hidden bg-card border border-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/patient-smile.jpeg"
                alt="Happy patient at Om Sai Dental"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-3 text-background">
                <div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] opacity-80">
                    Real patient
                  </div>
                  <div className="font-display text-xl sm:text-2xl leading-none mt-1">
                    Smile, restored.
                  </div>
                </div>
                <div className="grid place-items-center h-10 w-10 rounded-full bg-background/95 text-foreground">
                  <Sparkles className="h-4 w-4" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="col-span-3 row-span-2 relative rounded-2xl bg-primary text-primary-foreground p-4 flex flex-col justify-between overflow-hidden"
            >
              <div
                aria-hidden
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary-foreground/10"
              />
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] opacity-90">
                <IndianRupee className="h-3 w-3" />
                Implants from
              </div>
              <div>
                <div className="font-display text-3xl sm:text-4xl leading-none">
                  ₹30,000
                </div>
                <div className="text-[11px] mt-1 opacity-80">
                  No-cost EMI available
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="col-span-3 row-span-2 relative rounded-2xl bg-card border border-border p-4 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <ShieldCheck className="h-3 w-3 text-primary" />
                Experience
              </div>
              <div>
                <div className="font-display text-3xl sm:text-4xl leading-none">
                  12<span className="text-primary">+</span>
                </div>
                <div className="text-[11px] mt-1 text-muted-foreground">
                  Years of trusted care
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-border/60 bg-background/40 backdrop-blur">
        <Marquee
          speed={32}
          className="py-4 text-[13px] font-medium tracking-wide text-foreground/75"
          items={[
            "Prosthodontics",
            "Dental Implants",
            "Root Canal (RCT)",
            "Orthodontics",
            "Smile Makeovers",
            "Kids Dentistry",
            "Crowns & Bridges",
            "No-cost EMI",
          ]}
        />
      </div>
    </section>
  );
}
