"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, CheckCircle2 } from "lucide-react";

const CREDENTIALS = [
  "BDS, MDS (Prosthodontics & Implantology)",
  "Certified Implantologist",
  "12+ years of clinical experience",
  "Specialist in full-mouth rehab & smile design",
];

const FOCUS = [
  "Dental Implants & Implant-supported Prosthesis",
  "Crowns, Bridges & Veneers",
  "Full-mouth Rehabilitation",
  "Endodontic & Orthodontic treatments",
];

export function Doctors() {
  return (
    <section id="doctor" className="relative py-16 sm:py-20 lg:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
          ● Meet your doctor
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dr.jpg"
                alt="Dr. Aanchal Gupta, Prosthodontist & Implantologist"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-background/95 backdrop-blur px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground">
                <Award className="h-3 w-3 text-primary" />
                Specialist
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-background">
                <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] opacity-85">
                  Lead Doctor & Founder
                </div>
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[0.95] mt-1">
                  Dr. Aanchal Gupta
                </div>
                <div className="mt-1.5 sm:mt-2 text-xs sm:text-sm opacity-90">
                  Prosthodontist & Implantologist
                </div>
              </div>
            </div>

            <div
              aria-hidden
              className="hidden lg:block absolute -bottom-6 -right-6 -z-10 h-32 w-32 rounded-full bg-mint/40 blur-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6"
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              A specialist who{" "}
              <em className="italic text-primary">listens.</em>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              With over a decade of clinical experience, Dr. Aanchal Gupta has
              built her practice on three principles — clinical precision,
              genuine warmth, and zero shortcuts. Whether it&apos;s a single
              filling or a full-mouth reconstruction, you get the same
              specialist-led attention.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                  Qualifications
                </div>
                <ul className="space-y-2.5">
                  {CREDENTIALS.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                  Focus Areas
                </div>
                <ul className="space-y-2.5">
                  {FOCUS.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background pl-5 pr-2 py-2 text-sm font-semibold hover:bg-primary transition-colors"
              >
                Book a consultation
                <span className="grid place-items-center h-8 w-8 rounded-full bg-background text-foreground">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </span>
              </a>
              <a
                href="tel:+917009765037"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                Call the clinic
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
