"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  ShieldCheck,
  Sparkles,
  Star,
  Phone,
  IndianRupee,
  Award,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-accent/40 via-background to-background">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(55% 50% at 80% 0%, oklch(0.88 0.08 218 / 0.55) 0%, transparent 60%), radial-gradient(40% 40% at 0% 100%, oklch(0.85 0.13 125 / 0.30) 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <Badge variant="secondary" className="w-fit gap-1.5 px-3 py-1">
              <Award className="h-3.5 w-3.5" />
              Prosthodontist & Implantologist • 12+ Years Experience
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.05]">
              Get the Smile You&apos;ve Always Wanted with{" "}
              <span className="text-primary">Dental Implants.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Specialist-driven dental care in Vasant Kunj, New Delhi. From
              advanced implants to root canals, braces and smile makeovers — all
              under one roof with{" "}
              <span className="font-semibold text-foreground">
                Dr. Aanchal Gupta
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
              <div className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground">
                <IndianRupee className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">
                  Implants starting at ₹30,000
                </div>
                <div className="text-xs text-muted-foreground">
                  No-cost EMI available • Single sitting RCT • Free consultation
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#contact"
                className={buttonVariants({ size: "lg", className: "gap-2" })}
              >
                <Calendar className="h-5 w-5" />
                Book Free Consultation
              </a>
              <a
                href="tel:+917009765037"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className: "gap-2",
                })}
              >
                <Phone className="h-4 w-4" />
                Call: +91 70097 65037
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Sterilized & Safe
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-primary text-primary" />
                Specialist-led care
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                Painless treatment
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/25 via-accent to-primary/10 blur-2xl opacity-70" />
              <div className="relative rounded-[2rem] overflow-hidden border border-border bg-card shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero.png"
                  alt="Dental implants — Om Sai Dental"
                  width={1086}
                  height={1448}
                  className="block w-full h-auto"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-6 -left-6 rounded-2xl bg-card border border-border shadow-xl px-5 py-4 flex items-center gap-3"
              >
                <div className="grid place-items-center h-10 w-10 rounded-full bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">12+ Years</div>
                  <div className="text-xs text-muted-foreground">
                    of trusted care
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute -top-5 -right-4 rounded-2xl bg-card border border-border shadow-xl px-4 py-3 flex items-center gap-2"
              >
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-semibold">Specialist</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
