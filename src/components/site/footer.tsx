import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-background relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 mb-12 sm:mb-16">
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/images/logoom.jpeg"
                alt="Om Sai Dental and Implant Center"
                width={48}
                height={48}
                className="h-12 w-12 object-cover rounded-2xl"
              />
              <div className="leading-tight">
                <div className="font-display text-2xl">Om Sai Dental</div>
                <div className="text-[9px] font-medium opacity-60 uppercase tracking-[0.18em]">
                  & Implant Center
                </div>
              </div>
            </div>
            <p className="text-background/70 leading-relaxed max-w-md">
              Specialist-driven dental care in Vasant Kunj, New Delhi. Implants,
              prosthetics, root canals and orthodontics by Dr. Aanchal Gupta.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-mint/20 text-mint border border-mint/30 px-3 py-1.5 text-xs font-semibold">
              <Clock className="h-3.5 w-3.5" />
              Open today: 10:30 AM – 8:00 PM
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary mb-4">
              ● Quick Links
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5 sm:gap-y-3 text-sm text-background/75">
              <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors">Why Us</Link></li>
              <li><Link href="#doctor" className="hover:text-primary transition-colors">Doctor</Link></li>
              <li><Link href="#transformations" className="hover:text-primary transition-colors">Results</Link></li>
              <li><Link href="#testimonials" className="hover:text-primary transition-colors">Reviews</Link></li>
              <li><Link href="#faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary mb-4">
              ● Contact
            </div>
            <ul className="space-y-4 text-sm text-background/75">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  143/9, Gaushala Road,
                  <br />
                  Kishangarh, Vasant Kunj, New Delhi
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a href="tel:+917009765037" className="hover:text-primary">
                  +91 70097 65037
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <a
                  href="mailto:Omsaidental.143.9@gmail.com"
                  className="hover:text-primary break-all"
                >
                  Omsaidental.143.9@gmail.com
                </a>
              </li>
            </ul>

            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-background text-foreground pl-5 pr-1.5 py-1.5 text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Book a visit
              <span className="grid place-items-center h-8 w-8 rounded-full bg-foreground text-background group-hover:bg-primary-foreground group-hover:text-primary">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </span>
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2 border-y border-background/10">
          <div className="font-display text-[20vw] sm:text-[14vw] lg:text-[10rem] leading-none tracking-tight text-background/10 select-none whitespace-nowrap">
            Om Sai <em className="italic text-primary/30">Dental</em>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 text-xs text-background/55">
          <div>© {year} Om Sai Dental and Implant Center. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
