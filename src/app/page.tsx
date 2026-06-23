import type { Metadata } from "next";
import { branches } from "@/config/branch-configs";
import BranchPageClient from "@/components/BranchPageClient";

const branch = branches.hyderabad;

export const metadata: Metadata = {
  title: `${branch.heroTitle} | Balaji's Best Dental – Infinity Implant Studio`,
  description: `${branch.doctors.map((d) => d.name).join(" & ")} at Balaji's Best Dental – Infinity Implant Studio, ${branch.name}. Immediate loading implants, full-mouth rehab, painless sedation dentistry & CBCT-guided care. ${branch.contact.timings}.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${branch.heroTitle} | Balaji's Best Dental – Infinity Implant Studio`,
    description: `Specialist-led, technology-driven implant dentistry by ${branch.doctors[0].name} in ${branch.name}.`,
    url: "/",
    siteName: "Balaji's Best Dental – Infinity Implant Studio",
    images: [
      {
        url: "/images/logo-balaji.jpeg",
        width: 1200,
        height: 630,
        alt: `Balaji's Best Dental – Infinity Implant Studio – ${branch.name}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${branch.heroTitle} | Balaji's Best Dental – Infinity Implant Studio`,
    description: `Specialist-led, technology-driven implant dentistry by ${branch.doctors[0].name} in ${branch.name}.`,
    images: ["/images/logo-balaji.jpeg"],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Balaji's Best Dental – Infinity Implant Studio",
    image: "/images/logo-balaji.jpeg",
    url: "https://balajisbestdental.vercel.app/",
    telephone: branch.contact.phones[0],
    email: branch.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "GLR Enclave, Opp. NCL Godavari Apartments, Beside TNR School, Jeedimetla Pipeline Road",
      addressLocality: "Hyderabad",
      addressRegion: "TG",
      postalCode: "500067",
      addressCountry: "IN",
    },
    priceRange: "₹₹₹",
    openingHours: branch.contact.timings,
    sameAs: [branch.contact.googleMapsLink],
    medicalSpecialty: [
      "Dentistry",
      "DentalImplants",
      "Prosthodontics",
      "Endodontics",
      "Orthodontics",
      "PediatricDentistry",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BranchPageClient branch={branch} />
    </>
  );
}
