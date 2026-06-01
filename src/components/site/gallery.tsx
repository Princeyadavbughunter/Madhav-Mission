"use client";

import { motion } from "framer-motion";
import { Camera, Play, MapPin } from "lucide-react";

type Tile =
  | {
      type: "image";
      src: string;
      label: string;
      badge?: string;
      icon?: "pin";
    }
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
  {
    type: "video",
    src: "/images/om%20saicliNIC1.mp4",
    label: "Treatment Room",
  },
  {
    type: "video",
    src: "/images/OMCLINIC2.mp4",
    label: "Inside the Clinic",
  },
  {
    type: "video",
    src: "/images/OM%20CLININC3.mp4",
    label: "Walk-through",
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
            environment in the heart of Vasant Kunj, New Delhi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {TILES.map((tile, i) => (
            <motion.div
              key={tile.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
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
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                      {tile.icon === "pin" && (
                        <MapPin className="h-3 w-3" />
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
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/45 backdrop-blur px-2.5 py-1 text-[10px] font-semibold text-white uppercase tracking-wider">
                    <Play className="h-3 w-3 fill-white" />
                    Live
                  </div>
                </>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-90" />

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-sm font-semibold drop-shadow">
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
