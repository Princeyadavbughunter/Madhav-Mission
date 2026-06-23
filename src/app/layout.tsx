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
    default: "Balaji's Best Dental – Infinity Implant Studio | Advanced Dental Implants in Hyderabad",
    template: "%s | Balaji's Best Dental – Infinity Implant Studio",
  },
  description:
    "Balaji's Best Dental – Infinity Implant Studio: technology-driven, specialist-led implant dentistry in Jeedimetla, Hyderabad. Immediate loading implants (fixed teeth in 3 days), full-mouth rehab, painless sedation dentistry and in-house CBCT — all under one roof.",
  keywords:
    "dental implants Hyderabad, immediate loading implants Hyderabad, implant clinic Jeedimetla, fixed teeth in 3 days, painless dental implants, sedation dentistry Hyderabad, full mouth rehabilitation, Balaji's Best Dental, Dr. Balaji Gupta",
  authors: [{ name: "Balaji's Best Dental – Infinity Implant Studio" }],
  creator: "Balaji's Best Dental – Infinity Implant Studio",
  publisher: "Balaji's Best Dental – Infinity Implant Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://balajisbestdental.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Balaji's Best Dental – Infinity Implant Studio | Advanced Dental Implants in Hyderabad",
    description:
      "Technology-driven, specialist-led implant dentistry in Jeedimetla, Hyderabad. Immediate loading implants, full-mouth rehab, painless sedation dentistry and in-house CBCT — all under one roof.",
    url: 'https://balajisbestdental.vercel.app/',
    siteName: "Balaji's Best Dental – Infinity Implant Studio",
    images: [
      {
        url: '/images/logo-balaji.jpeg',
        width: 1200,
        height: 630,
        alt: "Balaji's Best Dental – Infinity Implant Studio",
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Balaji's Best Dental – Infinity Implant Studio | Advanced Dental Implants in Hyderabad",
    description:
      "Immediate loading implants, full-mouth rehab, painless sedation dentistry and in-house CBCT in Jeedimetla, Hyderabad.",
    images: ['/images/logo-balaji.jpeg'],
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
