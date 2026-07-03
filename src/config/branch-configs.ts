export type DoctorConfig = {
  name: string;
  title: string;
  image: string;
  description: string;
  highlights: string[];
  footer: string;
};

export type BranchConfig = {
  slug: string;
  name: string;
  doctors: DoctorConfig[];
  clinicImages: { src: string; alt: string }[];
  contact: {
    phones: string[];
    timings: string;
    address: string;
    email: string;
    googleMapEmbed: string;
    googleMapsLink: string;
  };
  usps: string[];
  pricing: {
    implant: string;
  };
  heroTitle: string;
  heroVideo: string;
  reviews: { name: string; initials: string; title: string; review: string; meta: string }[];
};

export const branches: Record<string, BranchConfig> = {
  kolhapur: {
    slug: 'kolhapur',
    name: 'Kolhapur',
    doctors: [
      {
        name: "Dr. Ashutosh Balasaheb Deshpande",
        title: "Implantologist | Invisalign Partner — Madhav Mission Dental Clinic",
        image: "/dr_deshpande.png",
        description: "Dr. Ashutosh Deshpande is a specialist Implantologist with over 27 years of clinical experience in advanced implant dentistry and smile transformations. He leads Dr. Ashutosh Deshpande's Madhav Mission in Khasbag, Kolhapur — one of the largest and most state-of-the-art dental setups in the region, offering specialist implantology, Invisalign treatments, and comprehensive dental care for the entire family.",
        highlights: [
          "27+ years of trusted clinical experience",
          "Dental Implants starting at ₹15,000",
          "Certified Invisalign Partner",
          "One of Kolhapur's largest dental setups",
        ],
        footer: "Every patient at Madhav Mission receives personally planned treatment by Dr. Ashutosh Deshpande — combining 27 years of expertise with a compassionate, patient-first approach and a team of 6 dedicated dental professionals."
      }
    ],
    clinicImages: [
      { src: "/clinic1.jpeg", alt: "State-of-the-art Clinic Room" },
      { src: "/clinic2.jpeg", alt: "Modern Dental Chair" },
      { src: "/clinic3.jpeg", alt: "Hygienic Equipment" }
    ],
    contact: {
      phones: ["9922018080", "9604099500", "9175323639"],
      timings: "Mon–Sat: 10 AM – 7 PM · Sun: Closed",
      address: "Deval Club, Ground Floor, Khasbag, Kolhapur, Maharashtra (Near Shahu Maidan Khau Galli)",
      email: "drashu_bd@yahoo.com",
      googleMapEmbed: "https://www.google.com/maps?q=Dr.+Ashutosh+Deshpande+Madhav+Mission+Khasbag+Kolhapur&output=embed",
      googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Dr.+Ashutosh+Deshpande+Madhav+Mission+Khasbag+Kolhapur"
    },
    usps: [
      "27 years of trusted implant expertise in Kolhapur",
      "Dental Implants at ₹15,000 – ₹18,000",
      "No-Cost EMI available",
      "Certified Invisalign Partner",
      "Kolhapur's largest state-of-the-art dental setup"
    ],
    pricing: {
      implant: "₹15,000 onwards*"
    },
    heroTitle: "Trusted Implant & Smile Specialist in Kolhapur",
    heroVideo: "/clinic4.mp4",
    reviews: [
      {
        name: "Rajesh Patil",
        initials: "R",
        title: "Best Implant Experience in Kolhapur!",
        meta: "Local Guide · 12 reviews · 3 months ago",
        review: "I had my dental implant done by Dr. Ashutosh Deshpande and the entire experience was exceptional. He is extremely professional, caring, and highly skilled. With 27 years of experience, his expertise truly shows. The clinic is very well-equipped — one of the best setups I have seen in Kolhapur. The implant procedure was smooth, painless, and the recovery was quick. Highly recommend Madhav Mission for anyone looking for quality dental care in Kolhapur."
      },
      {
        name: "Sneha Kulkarni",
        initials: "S",
        title: "Transformed My Smile with Invisalign!",
        meta: "Local Guide · 5 reviews · 1 month ago",
        review: "I got my Invisalign treatment done at Dr. Ashutosh Deshpande's Madhav Mission and I couldn't be happier. Dr. Deshpande is a certified Invisalign partner and his expertise really showed throughout the process. The clinic is modern, hygienic, and the staff is very warm and helpful. My smile has completely transformed and I feel so much more confident. Truly grateful to Dr. Ashutosh sir and his amazing team!"
      },
      {
        name: "Vikram Shinde",
        initials: "V",
        title: "27 Years of Trust — Absolutely Justified!",
        meta: "5 reviews · 2 months ago",
        review: "After researching multiple dental clinics in Kolhapur, I chose Dr. Ashutosh Deshpande's Madhav Mission for my implant procedure. The consultation was very thorough, and Dr. Deshpande explained every step clearly. The implant pricing at ₹15,000 is incredibly reasonable for the quality of care you receive. The no-cost EMI option also made it very convenient. The clinic setup is massive and state-of-the-art. A 5-star experience from start to finish!"
      }
    ]
  }
};
