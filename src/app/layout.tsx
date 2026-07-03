import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Ashutosh Deshpande's Madhav Mission | Implant & Invisalign Specialist in Kolhapur",
    template: "%s | Dr. Ashutosh Deshpande's Madhav Mission",
  },
  description:
    "Dr. Ashutosh Deshpande's Madhav Mission — 27 years of trusted implant dentistry in Kolhapur. Dental implants from ₹15,000, No-Cost EMI, Certified Invisalign Partner, and Kolhapur's largest state-of-the-art dental setup. Visit us at Khasbag, Kolhapur.",
  keywords:
    "dental implants Kolhapur, implant specialist Kolhapur, Invisalign Kolhapur, Dr. Ashutosh Deshpande, Madhav Mission dental, affordable implants Kolhapur, teeth implant Khasbag, best dentist Kolhapur, smile transformation Kolhapur, no cost EMI dental",
  authors: [{ name: "Dr. Ashutosh Deshpande's Madhav Mission" }],
  creator: "Dr. Ashutosh Deshpande's Madhav Mission",
  publisher: "Dr. Ashutosh Deshpande's Madhav Mission",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Dr. Ashutosh Deshpande's Madhav Mission | Implant & Invisalign Specialist in Kolhapur",
    description:
      "27 years of trusted implant dentistry in Kolhapur. Dental implants from ₹15,000, No-Cost EMI, Certified Invisalign Partner. Kolhapur's largest state-of-the-art dental setup.",
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: "Dr. Ashutosh Deshpande's Madhav Mission",
    images: [
      {
        url: '/images/logo.jpeg',
        width: 1200,
        height: 630,
        alt: "Dr. Ashutosh Deshpande's Madhav Mission – Kolhapur",
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Dr. Ashutosh Deshpande's Madhav Mission | Implant & Invisalign Specialist in Kolhapur",
    description:
      "27 years of trusted implant dentistry. Dental implants from ₹15,000, No-Cost EMI, Invisalign. Kolhapur's best dental setup.",
    images: ['/images/logo.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#22468c" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
