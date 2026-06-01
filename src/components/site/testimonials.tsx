"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const FEATURED = {
  name: "Priya Sharma",
  location: "Vasant Kunj",
  text: "Got my dental implants done by Dr. Aanchal — completely painless and the results look so natural. She’s a true specialist who explains every step and never rushes.",
  initials: "PS",
};

const TESTIMONIALS = [
  {
    name: "Rajeev Khanna",
    location: "Mahipalpur",
    text: "Best dental clinic in the area. Spotless, friendly, and the no-cost EMI option made implant treatment affordable.",
    initials: "RK",
  },
  {
    name: "Meera Patel",
    location: "Vasant Vihar",
    text: "My kids actually look forward to dental visits now! Dr. Aanchal is amazing with children.",
    initials: "MP",
  },
  {
    name: "Suresh Iyer",
    location: "Kishangarh",
    text: "Root canal done in a single sitting. Zero pain, fair pricing, very professional.",
    initials: "SI",
  },
  {
    name: "Neha Gupta",
    location: "Dwarka",
    text: "My smile makeover gave me so much confidence. Dr. Aanchal really listens — quality work, every step.",
    initials: "NG",
  },
  {
    name: "Arjun Rao",
    location: "Vasant Kunj",
    text: "Emergency appointment treated within 30 minutes. Genuine, caring people.",
    initials: "AR",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3">
              ● Patient love
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
              Loved by our{" "}
              <em className="italic text-primary">patients.</em>
            </h2>
          </div>
          <div className="inline-flex self-start lg:self-end items-center gap-3 rounded-full border border-border bg-background/60 backdrop-blur px-5 py-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <div className="text-sm">
              <span className="font-semibold">4.9</span>
              <span className="text-muted-foreground"> / 5 average rating</span>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-6 lg:row-span-2 relative rounded-3xl bg-ink text-background p-6 sm:p-8 lg:p-10 overflow-hidden"
          >
            <Quote className="h-10 w-10 sm:h-12 sm:w-12 text-primary opacity-60 mb-4 sm:mb-6" />
            <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-snug text-balance">
              &ldquo;{FEATURED.text}&rdquo;
            </p>
            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-background/15 flex items-center gap-3 sm:gap-4">
              <div className="grid place-items-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-semibold">
                {FEATURED.initials}
              </div>
              <div>
                <div className="font-semibold">{FEATURED.name}</div>
                <div className="text-sm text-background/60">
                  {FEATURED.location}
                </div>
              </div>
              <div className="ml-auto flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.05 + i * 0.04 }}
              className="relative rounded-2xl sm:rounded-3xl border border-border bg-card p-5 sm:p-6 lg:col-span-3 hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="grid place-items-center h-10 w-10 rounded-full bg-secondary text-primary font-semibold text-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {t.location}
                  </div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-3 w-3 fill-primary text-primary"
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="sm:col-span-2 lg:col-span-6 rounded-3xl border border-dashed border-border bg-cream/40 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6"
          >
            <div>
              <div className="text-[10px] font-semibold text-primary uppercase tracking-[0.2em] mb-1">
                Have a story?
              </div>
              <div className="font-display text-xl sm:text-2xl lg:text-3xl leading-tight">
                Share your Om Sai experience.
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Your review helps others find specialist-led care.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-semibold whitespace-nowrap"
            >
              Write a review
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
