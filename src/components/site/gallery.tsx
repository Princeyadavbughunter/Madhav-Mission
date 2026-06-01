"use client";

import { motion } from "framer-motion";
import { Play, MapPin } from "lucide-react";

type Tile =
  | { type: "image"; src: string; label: string; badge?: string; icon?: "pin" }
  | { type: "video"; src: string; label: string };

const TILES: Tile[] = [
  {
    type: "image",
    src: "/images/clinic-front.jpeg",
    label: "Om Sai Dental — Vasant Kunj",
    badge: "Clinic",
    icon: "pin",
  },
  {
    type: "image",
    src: "/images/clinic-treatment1.jpeg",
    label: "Dr. Aanchal in action",
    badge: "Treatment",
  },
  {
    type: "image",
    src: "/images/patient-smile.jpeg",
    label: "Happy patient post-treatment",
    badge: "Smile",
  },
  { type: "video", src: "/images/om%20saicliNIC1.mp4", label: "Treatment Room" },
  { type: "video", src: "/images/OMCLINIC2.mp4", label: "Inside the Clinic" },
  { type: "video", src: "/images/OM%20CLININC3.mp4", label: "Walk-through" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3">
              ● Our Clinic
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
              Inside the{" "}
              <em className="italic text-primary">clinic.</em>
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-md lg:text-right">
            Sterilized rooms, modern equipment, and a calm atmosphere — in the
            heart of Vasant Kunj.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TILES.map((tile, i) => (
            <motion.div
              key={tile.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border group bg-muted"
            >
              {tile.type === "image" ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tile.src}
                    alt={tile.label}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {tile.badge && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur text-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                      {tile.icon === "pin" && (
                        <MapPin className="h-3 w-3 text-primary" />
                      )}
                      {tile.badge}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <video
                    src={tile.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    aria-label={tile.label}
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-ink/65 backdrop-blur px-2.5 py-1 text-[10px] font-semibold text-background uppercase tracking-[0.16em]">
                    <Play className="h-3 w-3 fill-background" />
                    Live
                  </div>
                </>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 text-background">
                <div className="font-display text-lg sm:text-xl leading-tight drop-shadow">
                  {tile.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
