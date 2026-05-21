"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Vasant Kunj",
    text: "Got my dental implants done by Dr. Aanchal — completely painless and the results look so natural. She's a true specialist who explains every step.",
    rating: 5,
  },
  {
    name: "Rajeev Khanna",
    location: "Mahipalpur",
    text: "Best dental clinic in the area. The clinic is spotless, staff is friendly, and the no-cost EMI option made the implant treatment affordable.",
    rating: 5,
  },
  {
    name: "Meera Patel",
    location: "Vasant Vihar",
    text: "My kids actually look forward to their dental visits now! Dr. Aanchal is amazing with children and very patient.",
    rating: 5,
  },
  {
    name: "Suresh Iyer",
    location: "Kishangarh",
    text: "Got my root canal done in a single sitting. Zero pain, fair pricing, and very professional approach. Highly recommend Om Sai Dental.",
    rating: 5,
  },
  {
    name: "Neha Gupta",
    location: "Dwarka",
    text: "My smile makeover here gave me so much confidence. Dr. Aanchal really listens and delivers exactly what you want — quality work.",
    rating: 5,
  },
  {
    name: "Arjun Rao",
    location: "Vasant Kunj",
    text: "Booked an emergency appointment and was treated within 30 minutes. Genuine, caring people. Great experience from start to finish.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Patient Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Loved by our patients
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Real stories from people who trusted us with their smiles in
            Vasant Kunj.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-border bg-background px-5 py-2.5">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <div className="text-sm font-semibold">
              4.9 / 5 from happy patients
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col gap-4 h-full">
                  <Quote className="h-8 w-8 text-primary/40" />
                  <p className="text-foreground/90 leading-relaxed flex-1">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {t.location}
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
