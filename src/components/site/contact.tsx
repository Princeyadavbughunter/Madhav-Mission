"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const hours = [
  { day: "Monday – Sunday", time: "10:30 AM – 8:00 PM" },
];

const contactItems = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "143/9, Gaushala Road, Kishangarh, Vasant Kunj, New Delhi",
    href: "https://www.google.com/maps/place/Om+Sai+Dental+%26+Implant+Centre+%E2%80%93+Dentist+Near+Me+South+Delhi/@28.5201776,77.1676541,17z",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 70097 65037",
    href: "tel:+917009765037",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "Omsaidental.143.9@gmail.com",
    href: "mailto:Omsaidental.143.9@gmail.com",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Book your free consultation today
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We&apos;re here to answer your questions and get you smiling sooner.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-8 lg:p-10 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <p className="opacity-90">
              Reach out via call, email or visit our clinic in Vasant Kunj
              during working hours. We&apos;ll respond within 24 hours.
            </p>

            <div className="flex flex-col gap-5 mt-2">
              {contactItems.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 group"
                >
                  <div className="grid place-items-center h-11 w-11 rounded-xl bg-white/15 backdrop-blur group-hover:bg-white/25 transition-colors shrink-0">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm opacity-80">{c.label}</div>
                    <div className="font-medium break-words">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-4 pt-6 border-t border-white/20">
              <div className="flex items-center gap-2 mb-3 font-semibold">
                <Clock className="h-5 w-5" />
                Clinic Hours
              </div>
              <div className="flex flex-col gap-2">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between text-sm opacity-90 gap-3"
                  >
                    <span>{h.day}</span>
                    <span className="font-medium text-right">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/15 mt-2 aspect-[16/10]">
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
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card p-8 lg:p-10 flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Thank you! Dr. Aanchal's team will contact you shortly to confirm your appointment."
              );
            }}
          >
            <h3 className="text-2xl font-bold">Request Appointment</h3>
            <p className="text-sm text-muted-foreground -mt-3">
              Free consultation • No-cost EMI available
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">Full Name *</label>
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">Phone *</label>
                <input
                  required
                  type="tel"
                  placeholder="+91 00000 00000"
                  className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Service Interested In</label>
              <select
                className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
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
              <label className="text-sm font-medium">Message (optional)</label>
              <textarea
                rows={4}
                placeholder="Tell us briefly what you need..."
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
              />
            </div>

            <Button type="submit" size="lg" className="gap-2 mt-2">
              <Calendar className="h-5 w-5" />
              Request Appointment
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
