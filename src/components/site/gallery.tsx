"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const IMAGES = [
  { src: "/images/clinic2.jpg", alt: "Om Sai Dental clinic interior" },
  { src: "/images/clinic3.jpg", alt: "Treatment room at Om Sai Dental" },
  { src: "/images/clinic4.jpg", alt: "Reception area at Om Sai Dental" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            <Camera className="h-4 w-4" />
            Our Clinic
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            A clean, modern, comfortable space
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Step inside Om Sai Dental — sterilized treatment rooms, modern
            equipment, and a calm environment designed for your comfort.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {IMAGES.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border group"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${img.src})` }}
                role="img"
                aria-label={img.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
