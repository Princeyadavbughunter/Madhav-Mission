import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Om Sai Dental and Implant Center | Vasant Kunj, Delhi — Dr. Aanchal Gupta",
  description:
    "Specialist-driven dental care in Vasant Kunj, New Delhi. Dental implants starting ₹30,000 with no-cost EMI. Prosthodontics, Implantology, Endodontics & Orthodontics by Dr. Aanchal Gupta (12+ years experience).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
