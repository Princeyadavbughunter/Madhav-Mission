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
    default: "Om Sai Dental & Implant Center – Painless, Premium Dentistry in Vasant Kunj, New Delhi",
    template: "%s | Om Sai Dental & Implant Center",
  },
  description:
    "Om Sai Dental & Implant Center: affordable, tech-driven and painless dentistry in Vasant Kunj, New Delhi. In the heart of Vasant Kunj, South Delhi. Implants, braces, Invisalign, cosmetic dentistry and more, under one roof.",
  keywords:
    "Om Sai Dental & Implant Center, dentist Vasant Kunj, dentist South Delhi, dental implants Vasant Kunj, dentist Kishangarh, painless dentistry, cosmetic dentistry, Dr. Aanchal Gupta",
  authors: [{ name: "Om Sai Dental & Implant Center" }],
  creator: "Om Sai Dental & Implant Center",
  publisher: "Om Sai Dental & Implant Center",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://omsaidental.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Om Sai Dental & Implant Center – Painless Dentistry in Vasant Kunj, New Delhi",
    description:
      "Premium, painless dental care in Borivali West and Andheri West. Implants, Invisalign, braces, cosmetic dentistry and more — all under one roof.",
    url: 'https://omsaidental.vercel.app/',
    siteName: "Om Sai Dental & Implant Center",
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: "Om Sai Dental & Implant Center",
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Om Sai Dental & Implant Center – Painless Dentistry in Vasant Kunj, New Delhi",
    description:
      "Borivali West & Andheri West. Implants, Invisalign, braces, cosmetic dentistry and more.",
    images: ['/images/logo.png'],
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
        <meta name="theme-color" content="#485b51" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
