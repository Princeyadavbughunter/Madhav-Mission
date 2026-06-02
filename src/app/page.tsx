import type { Metadata } from "next";
import { branches } from "@/config/branch-configs";
import BranchPageClient from "@/components/BranchPageClient";

const branch = branches.vasantkunj;

export const metadata: Metadata = {
  title: `${branch.heroTitle} | Om Sai Dental & Implant Center`,
  description: `${branch.doctors.map((d) => d.name).join(" & ")} at Om Sai Dental & Implant Center, ${branch.name}. Painless implants, crowns, root canals & smile design. ${branch.contact.timings}.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${branch.heroTitle} | Om Sai Dental & Implant Center`,
    description: `Specialist-led, painless dentistry by ${branch.doctors[0].name} in ${branch.name}.`,
    url: "/",
    siteName: "Om Sai Dental & Implant Center",
    images: [
      {
        url: "/images/logoom.jpeg",
        width: 1200,
        height: 630,
        alt: `Om Sai Dental & Implant Center – ${branch.name}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${branch.heroTitle} | Om Sai Dental & Implant Center`,
    description: `Specialist-led, painless dentistry by ${branch.doctors[0].name} in ${branch.name}.`,
    images: ["/images/logoom.jpeg"],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Om Sai Dental and Implant Center",
    image: "/images/logoom.jpeg",
    url: "https://omsaidental.vercel.app/",
    telephone: branch.contact.phones[0],
    email: branch.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "143/9, Gaushala Road, Kishangarh",
      addressLocality: "Vasant Kunj, New Delhi",
      addressRegion: "DL",
      postalCode: "110070",
      addressCountry: "IN",
    },
    priceRange: "₹₹",
    openingHours: branch.contact.timings,
    sameAs: [branch.contact.googleMapsLink],
    medicalSpecialty: [
      "Dentistry",
      "Prosthodontics",
      "DentalImplants",
      "Endodontics",
      "Orthodontics",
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
