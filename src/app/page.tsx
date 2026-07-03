import type { Metadata } from "next";
import { branches } from "@/config/branch-configs";
import BranchPageClient from "@/components/BranchPageClient";

const branch = branches.kolhapur;

export const metadata: Metadata = {
  title: `${branch.heroTitle} | Dr. Ashutosh Deshpande's Madhav Mission`,
  description: `${branch.doctors.map((d) => d.name).join(" & ")} at Dr. Ashutosh Deshpande's Madhav Mission, ${branch.name}. 27 years of trusted implant dentistry, Invisalign Partner, dental implants from ₹15,000 with No-Cost EMI. ${branch.contact.timings}.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${branch.heroTitle} | Dr. Ashutosh Deshpande's Madhav Mission`,
    description: `27 years of trusted implant expertise by ${branch.doctors[0].name} in ${branch.name}. Implants from ₹15,000, No-Cost EMI, Invisalign Partner.`,
    url: "/",
    siteName: "Dr. Ashutosh Deshpande's Madhav Mission",
    images: [
      {
        url: "/images/logo.jpeg",
        width: 1200,
        height: 630,
        alt: `Dr. Ashutosh Deshpande's Madhav Mission – ${branch.name}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${branch.heroTitle} | Dr. Ashutosh Deshpande's Madhav Mission`,
    description: `27 years of trusted implant expertise by ${branch.doctors[0].name} in ${branch.name}. Implants from ₹15,000, No-Cost EMI, Invisalign Partner.`,
    images: ["/images/logo.jpeg"],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Dr. Ashutosh Deshpande's Madhav Mission",
    image: "/images/logo.jpeg",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    telephone: branch.contact.phones[0],
    email: branch.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Deval Club, Ground Floor, Khasbag, Near Shahu Maidan Khau Galli",
      addressLocality: "Kolhapur",
      addressRegion: "MH",
      postalCode: "416001",
      addressCountry: "IN",
    },
    priceRange: "₹₹",
    openingHours: branch.contact.timings,
    sameAs: [branch.contact.googleMapsLink],
    medicalSpecialty: [
      "Dentistry",
      "DentalImplants",
      "Prosthodontics",
      "Orthodontics",
      "CosmeticDentistry",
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
