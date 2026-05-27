"use client";

import { motion } from "framer-motion";
import { Camera, Play } from "lucide-react";

const VIDEOS = [
  {
    src: "/images/om%20saicliNIC1.mp4",
    label: "Treatment Room",
  },
  {
    src: "/images/OMCLINIC2.mp4",
    label: "Reception Area",
  },
  {
    src: "/images/OM%20CLININC3.mp4",
    label: "Clinic Interior",
  },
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
            Take a tour of Om Sai Dental
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Sterilized treatment rooms, modern equipment, and a calm
            environment designed for your comfort.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {VIDEOS.map((v, i) => (
            <motion.div
              key={v.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border group bg-muted"
            >
              <video
                src={v.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                aria-label={v.label}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-90 group-hover:opacity-100 transition-opacity" />

              <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur px-2.5 py-1 text-[10px] font-semibold text-white uppercase tracking-wider">
                <Play className="h-3 w-3 fill-white" />
                Live
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-sm font-semibold drop-shadow">
                  {v.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
