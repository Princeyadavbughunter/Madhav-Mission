import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Image
                src="/images/logoom.jpeg"
                alt="Om Sai Dental and Implant Center"
                width={44}
                height={44}
                className="h-11 w-11 object-cover rounded-lg"
              />
              <span className="text-lg font-semibold leading-tight">
                Om Sai Dental
                <span className="block text-[10px] font-medium opacity-70 uppercase tracking-wider">
                  & Implant Center
                </span>
              </span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Specialist-driven dental care in Vasant Kunj, New Delhi. Quality
              implants, prosthetics, root canals and orthodontics by Dr. Aanchal
              Gupta.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary/15 text-primary px-3 py-1.5 text-xs font-semibold">
              <Clock className="h-3.5 w-3.5" />
              Open: 10:30 AM – 8:00 PM
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm opacity-80">
              <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors">Why Us</Link></li>
              <li><Link href="#doctor" className="hover:text-primary transition-colors">Doctor</Link></li>
              <li><Link href="#transformations" className="hover:text-primary transition-colors">Results</Link></li>
              <li><Link href="#testimonials" className="hover:text-primary transition-colors">Reviews</Link></li>
              <li><Link href="#faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Specializations</h4>
            <ul className="space-y-2.5 text-sm opacity-80">
              <li>Prosthodontics</li>
              <li>Implantology</li>
              <li>Endodontics (RCT)</li>
              <li>Orthodontics & Aligners</li>
              <li>Smile Makeover</li>
              <li>Kids Dentistry</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  143/9, Gaushala Road,
                  <br />
                  Kishangarh, Vasant Kunj,
                  <br />
                  New Delhi
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="tel:+917009765037"
                  className="hover:text-primary"
                >
                  +91 70097 65037
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <a
                  href="mailto:Omsaidental.143.9@gmail.com"
                  className="hover:text-primary break-all"
                >
                  Omsaidental.143.9@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-sm opacity-70">
          <div>© {year} Om Sai Dental and Implant Center. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
