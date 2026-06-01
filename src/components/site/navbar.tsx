"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "Why Us" },
  { href: "#doctor", label: "Doctor" },
  { href: "#transformations", label: "Results" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-2.5">
          <Image
            src="/images/logoom.jpeg"
            alt="Om Sai Dental and Implant Center"
            width={44}
            height={44}
            priority
            className="h-11 w-11 object-cover rounded-lg"
          />
          <span className="hidden sm:block text-base font-semibold tracking-tight leading-tight">
            Om Sai <span className="text-primary">Dental</span>
            <span className="block text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
              & Implant Center
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+917009765037"
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            +91 70097 65037
          </a>
          <a href="#contact" className={buttonVariants({ size: "lg" })}>
            Book Appointment
          </a>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-muted"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+917009765037"
              className="flex items-center gap-2 text-sm font-medium pt-2 border-t border-border"
            >
              <Phone className="h-4 w-4 text-primary" />
              +91 70097 65037
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className={buttonVariants({ size: "lg", className: "mt-2" })}
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
