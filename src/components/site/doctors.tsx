"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Stethoscope,
  Users,
  CheckCircle2,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const credentials = [
  "BDS, MDS (Prosthodontics & Implantology)",
  "Certified Implantologist",
  "Specialist in full-mouth rehabilitation & smile design",
  "12+ years of clinical experience",
];

const focusAreas = [
  "Dental Implants & Implant-supported Prosthesis",
  "Crowns, Bridges & Veneers",
  "Full-mouth Rehabilitation",
  "Endodontic & Orthodontic treatments",
];

export function Doctors() {
  return (
    <section id="doctor" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Meet Your Doctor
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Expert hands, caring heart
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Your treatment is led by a qualified specialist — not delegated.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-12 items-center rounded-3xl border border-border bg-card p-6 lg:p-10 shadow-sm"
        >
          <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-3xl overflow-hidden bg-muted">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url(/images/dr.jpg)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/95 backdrop-blur p-3 flex items-center gap-3">
              <div className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Specialist</div>
                <div className="text-sm font-semibold">
                  Prosthodontist & Implantologist
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">
                Lead Doctor & Founder
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Dr. Aanchal Gupta
              </h3>
              <div className="flex items-center gap-2 mt-2 text-primary font-medium">
                <Stethoscope className="h-4 w-4" />
                Prosthodontist & Implantologist
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              With over 12 years of clinical experience, Dr. Aanchal Gupta is a
              qualified specialist dedicated to delivering world-class dental
              care. Her quality-focused approach and gentle technique have made
              her a trusted name for dental implants, prosthetic rehab, and
              cosmetic dentistry in Vasant Kunj.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 font-semibold text-sm mb-3">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  Qualifications
                </div>
                <ul className="space-y-2">
                  {credentials.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 font-semibold text-sm mb-3">
                  <Users className="h-4 w-4 text-primary" />
                  Focus Areas
                </div>
                <ul className="space-y-2">
                  {focusAreas.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className={buttonVariants({ size: "lg" })}
              >
                Book a Consultation
              </a>
              <a
                href="tel:+917009765037"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                Call the Clinic
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
