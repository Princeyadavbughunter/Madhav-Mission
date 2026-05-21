"use client";

import { motion } from "framer-motion";
import {
  Smile,
  Sparkles,
  Stethoscope,
  Bone,
  Baby,
  ScanLine,
  ShieldPlus,
  Crown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SPECIALIZATIONS = [
  {
    icon: Crown,
    title: "Prosthodontics",
    desc: "Crowns, bridges, veneers and full-mouth rehab by a qualified Prosthodontist.",
    badge: "Specialist",
  },
  {
    icon: Bone,
    title: "Dental Implants",
    desc: "Permanent tooth replacement with world-class implant systems.",
    badge: "From ₹30,000",
  },
  {
    icon: Stethoscope,
    title: "Endodontics (RCT)",
    desc: "Painless, single-sitting root canal treatment with advanced rotary endodontics.",
    badge: "Specialist",
  },
  {
    icon: Smile,
    title: "Orthodontics & Aligners",
    desc: "Traditional braces and clear aligners for perfectly straight teeth.",
    badge: "Specialist",
  },
];

const SERVICES = [
  {
    icon: Sparkles,
    title: "Smile Makeover",
    desc: "Veneers, whitening and cosmetic dentistry for a confident new you.",
  },
  {
    icon: ShieldPlus,
    title: "Cleaning & Polishing",
    desc: "Scaling, polishing and preventive care for healthy teeth and gums.",
  },
  {
    icon: Baby,
    title: "Kids Dentistry",
    desc: "Gentle, friendly dental care designed especially for children.",
  },
  {
    icon: ScanLine,
    title: "Digital X-Ray & Scans",
    desc: "Low-radiation digital imaging for accurate, instant diagnosis.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Our Specializations
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Specialist-driven dental care
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Four core specializations and a full range of general dental
            services — all delivered with quality-focused, painless treatment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {SPECIALIZATIONS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card className="h-full hover:border-primary/50 hover:shadow-xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-semibold px-2.5 py-1 rounded-bl-lg uppercase tracking-wider">
                  {s.badge}
                </div>
                <CardContent className="p-6 flex flex-col gap-3 pt-8">
                  <div className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div className="h-full rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all group">
                <div className="grid place-items-center h-10 w-10 rounded-lg bg-primary/10 text-primary mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
