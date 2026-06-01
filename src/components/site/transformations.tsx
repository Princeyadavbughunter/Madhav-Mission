"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

const PAIRS = [
  {
    title: "Smile makeover with crowns",
    desc: "Stained, gappy teeth restored to a balanced natural smile.",
    tag: "Crowns",
    before: "/images/ba1-before.jpeg",
    after: "/images/ba1-after.jpeg",
  },
  {
    title: "Anterior smile correction",
    desc: "Damaged front teeth rebuilt with precision-fit crowns.",
    tag: "Cosmetic",
    before: "/images/ba2-before.jpeg",
    after: "/images/ba2-after.jpeg",
  },
  {
    title: "Cleaning & restoration",
    desc: "Professionally cleaned and restored to a healthy finish.",
    tag: "Hygiene",
    before: "/images/ba3-before.jpeg",
    after: "/images/ba3-after.jpeg",
  },
];

const SMILES = [
  { src: "/images/smile-lady.jpeg", alt: "Patient after smile correction" },
  { src: "/images/smile-closeup.jpeg", alt: "Close-up cosmetic dentistry result" },
  { src: "/images/smile-patient.jpeg", alt: "Patient with new dentures" },
  { src: "/images/patient-smile.jpeg", alt: "Happy patient at Om Sai Dental" },
];

export function Transformations() {
  return (
    <section id="transformations" className="py-16 sm:py-20 lg:py-32 bg-cream/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3">
              ● Smile Transformations
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
              Real patients.{" "}
              <em className="italic text-primary">Real</em> results.
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-md lg:text-right">
            Authentic before & after photos from Dr. Aanchal&apos;s patients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mb-16">
          {PAIRS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group relative rounded-3xl bg-card border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all overflow-hidden"
            >
              <div className="absolute top-3 right-3 z-10 rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm text-[10px] font-semibold px-2.5 py-1 uppercase tracking-[0.16em]">
                {p.tag}
              </div>

              <div className="grid grid-cols-2 gap-1 p-3 pb-0">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.before}
                    alt={`${p.title} — before`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 left-2 rounded-md bg-ink/85 backdrop-blur text-background text-[10px] font-bold px-2 py-0.5 uppercase tracking-[0.14em]">
                    Before
                  </div>
                </div>

                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.after}
                    alt={`${p.title} — after`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 left-2 rounded-md bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 uppercase tracking-[0.14em]">
                    After
                  </div>
                </div>
              </div>

              <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 z-10 grid place-items-center h-9 w-9 rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-card">
                <MoveRight className="h-4 w-4" />
              </div>

              <div className="p-5 pt-4">
                <h3 className="font-display text-2xl leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-5 sm:mb-6">
            <div className="text-[10px] font-semibold text-primary uppercase tracking-[0.2em] mb-2">
              More smiles
            </div>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              Happy patients from our clinic
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {SMILES.map((s, i) => (
              <motion.div
                key={s.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
