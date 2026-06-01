"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "Why Us" },
  { href: "#doctor", label: "Doctor" },
  { href: "#transformations", label: "Results" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/75 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-2.5 group">
          <Image
            src="/images/logoom.jpeg"
            alt="Om Sai Dental and Implant Center"
            width={40}
            height={40}
            priority
            className="h-10 w-10 object-cover rounded-xl ring-1 ring-border"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-xl tracking-tight">
              Om Sai
            </span>
            <span className="text-[9px] font-medium text-muted-foreground uppercase tracking-[0.18em]">
              Dental & Implant Center
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-background/60 backdrop-blur px-1.5 py-1.5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-foreground/70 hover:bg-foreground hover:text-background transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+917009765037"
            className="flex items-center gap-1.5 text-[13px] font-medium text-foreground/80 hover:text-primary"
          >
            <Phone className="h-3.5 w-3.5" />
            70097 65037
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-foreground text-background pl-4 pr-1.5 py-1.5 text-[13px] font-semibold hover:bg-primary transition-colors"
          >
            Book Visit
            <span className="grid place-items-center h-7 w-7 rounded-full bg-background text-foreground group-hover:bg-background/90">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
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
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-foreground/80 hover:text-primary py-2.5 border-b border-border/50 last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+917009765037"
              className="flex items-center gap-2 text-sm font-medium pt-3 pb-1 text-foreground/80"
            >
              <Phone className="h-4 w-4 text-primary" />
              +91 70097 65037
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground text-background py-3 text-sm font-semibold"
            >
              Book Visit
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
