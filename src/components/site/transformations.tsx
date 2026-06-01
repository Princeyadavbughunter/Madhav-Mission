"use client";

import { motion } from "framer-motion";
import { Sparkles, MoveRight } from "lucide-react";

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
    desc: "Professionally cleaned and restored to a healthy, bright finish.",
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
    <section id="transformations" className="py-20 lg:py-28 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            <Sparkles className="h-4 w-4" />
            Smile Transformations
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Real patients, real results
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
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
              className="group relative rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg hover:border-primary/40 transition-all overflow-hidden"
            >
              <div className="absolute top-3 right-3 z-10 rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider">
                {p.tag}
              </div>

              <div className="grid grid-cols-2 gap-1 p-3 pb-0">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.before}
                    alt={`${p.title} — before`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent h-12" />
                  <div className="absolute bottom-2 left-2 rounded-md bg-foreground/85 backdrop-blur text-background text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                    Before
                  </div>
                </div>

                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.after}
                    alt={`${p.title} — after`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent h-12" />
                  <div className="absolute bottom-2 left-2 rounded-md bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                    After
                  </div>
                </div>
              </div>

              <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 z-10 grid place-items-center h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-card">
                <MoveRight className="h-3.5 w-3.5" />
              </div>

              <div className="p-4 pt-4">
                <h3 className="font-semibold text-base leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
              More Smiles
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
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
                className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
