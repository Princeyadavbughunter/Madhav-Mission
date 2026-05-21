"use client";

import { motion } from "framer-motion";
import {
  Award,
  Clock,
  ShieldCheck,
  Microscope,
  Heart,
  CreditCard,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Specialist-Led Treatments",
    desc: "Every treatment is planned and delivered by a qualified Prosthodontist & Implantologist — not a general dentist.",
  },
  {
    icon: Microscope,
    title: "Latest Technology",
    desc: "Digital X-rays, intraoral cameras, and modern sterilization protocols for accurate, safe care.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Care",
    desc: "World-class implant systems and premium materials — we never compromise on quality.",
  },
  {
    icon: Heart,
    title: "Painless Treatment",
    desc: "Gentle techniques and modern anaesthesia for comfortable, anxiety-free visits.",
  },
  {
    icon: CreditCard,
    title: "Affordable & EMI",
    desc: "Transparent pricing with no-cost EMI options so quality care is within everyone's reach.",
  },
  {
    icon: Clock,
    title: "Convenient Timings",
    desc: "Open 10:30 AM – 8:00 PM. Evening appointments to fit your work schedule.",
  },
];

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "1000+", label: "Happy Patients" },
  { value: "4", label: "Specializations" },
  { value: "₹30K", label: "Implants Starting" },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
              Why Choose Om Sai Dental
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Care that goes beyond the chair.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              At Om Sai Dental and Implant Center we combine clinical
              excellence with genuine warmth. Every patient is treated like
              family — with transparent treatment plans, honest advice, and
              lasting results, by a qualified specialist.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-background p-5"
                >
                  <div className="text-3xl font-bold text-primary">
                    {s.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {reasons.map((r) => (
              <div
                key={r.title}
                className="rounded-2xl border border-border bg-background p-5 hover:border-primary/50 hover:shadow-md transition-all"
              >
                <div className="grid place-items-center h-10 w-10 rounded-lg bg-primary/10 text-primary mb-3">
                  <r.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-1">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {r.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
