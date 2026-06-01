"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

const HOURS = [{ day: "Mon – Sun", time: "10:30 AM – 8:00 PM" }];

const CONTACTS = [
  {
    icon: MapPin,
    label: "Visit",
    value: "143/9, Gaushala Road, Kishangarh, Vasant Kunj, New Delhi",
    href: "https://www.google.com/maps/place/Om+Sai+Dental+%26+Implant+Centre+%E2%80%93+Dentist+Near+Me+South+Delhi/@28.5201776,77.1676541,17z",
  },
  {
    icon: Phone,
    label: "Call",
    value: "+91 70097 65037",
    href: "tel:+917009765037",
  },
  {
    icon: Mail,
    label: "Email",
    value: "Omsaidental.143.9@gmail.com",
    href: "mailto:Omsaidental.143.9@gmail.com",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3">
              ● Book a visit
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
              Let&apos;s start your{" "}
              <em className="italic text-primary">smile.</em>
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-md lg:text-right">
            Free consultation. No-cost EMI. Honest pricing. We&apos;ll get back
            within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="rounded-3xl bg-ink text-background p-6 sm:p-8 overflow-hidden relative">
              <div
                aria-hidden
                className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-primary/20"
              />
              <div className="relative">
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80 mb-4">
                  ● Get in touch
                </div>
                <div className="flex flex-col gap-5">
                  {CONTACTS.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        c.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-start gap-4 group"
                    >
                      <div className="grid place-items-center h-10 w-10 rounded-xl bg-background/10 backdrop-blur group-hover:bg-primary transition-colors shrink-0">
                        <c.icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-semibold opacity-70 uppercase tracking-[0.16em]">
                          {c.label}
                        </div>
                        <div className="text-sm break-words mt-0.5">
                          {c.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-7 pt-6 border-t border-background/15">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] opacity-80 mb-3">
                    <Clock className="h-3.5 w-3.5" />
                    Clinic hours
                  </div>
                  {HOURS.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="opacity-80">{h.day}</span>
                      <span className="font-semibold">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-border aspect-[16/10]">
              <iframe
                title="Om Sai Dental & Implant Center location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.6499543149203!2d77.1676541!3d28.5201776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1fa0c44c3d19%3A0x3f01bf743317eced!2sOm%20Sai%20Dental%20%26%20Implant%20Centre%20%E2%80%93%20Dentist%20Near%20Me%20South%20Delhi!5e0!3m2!1sen!2sin!4v1779364461101!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 rounded-3xl border border-border bg-card p-5 sm:p-8 lg:p-10 flex flex-col gap-4 sm:gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Thank you! Dr. Aanchal's team will contact you shortly to confirm your appointment."
              );
            }}
          >
            <div>
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight">
                Request appointment
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Free consultation • No-cost EMI available
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="h-12 rounded-xl border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Phone *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+91 00000 00000"
                  className="h-12 rounded-xl border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="h-12 rounded-xl border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Service interested in
              </label>
              <select
                className="h-12 rounded-xl border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option>Dental Implants</option>
                <option>Crowns / Bridges / Veneers (Prosthodontics)</option>
                <option>Root Canal (Endodontics)</option>
                <option>Braces / Aligners (Orthodontics)</option>
                <option>Smile Makeover</option>
                <option>Kids Dentistry</option>
                <option>General Check-up</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Message (optional)
              </label>
              <textarea
                rows={4}
                placeholder="Tell us briefly what you need..."
                className="rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background pl-6 pr-2 py-2 text-sm font-semibold hover:bg-primary transition-colors self-start mt-2"
            >
              Request appointment
              <span className="grid place-items-center h-9 w-9 rounded-full bg-background text-foreground">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
