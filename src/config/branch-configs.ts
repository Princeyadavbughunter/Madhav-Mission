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
  reviews: { name: string; initials: string; date: string; review: string }[];
};

export const branches: Record<string, BranchConfig> = {
  vasantkunj: {
    slug: 'vasantkunj',
    name: 'Vasant Kunj',
    doctors: [
      {
        name: "Dr. Aanchal Gupta",
        title: "B.D.S., M.D.S. — Prosthodontist & Implantologist",
        image: "/images/dr.jpg",
        description: "Dr. Aanchal Gupta is a qualified Prosthodontist & Implantologist with over 12 years of clinical experience. She founded Om Sai Dental & Implant Center to bring specialist-led, painless, and affordable dental care to Vasant Kunj, New Delhi. Her quality-focused approach and gentle technique have made her a trusted name for dental implants, prosthetic rehab and cosmetic dentistry across South Delhi.",
        highlights: [
          "MDS Prosthodontics & Implantology",
          "Certified Implantologist",
          "Specialist in full-mouth rehab & smile design",
          "12+ years of clinical experience"
        ],
        footer: "Every treatment is personally planned and delivered by Dr. Aanchal — never delegated. She treats every patient like family, with transparent advice and lasting results."
      }
    ],
    clinicImages: [
      { src: "/images/clinic-front.jpeg", alt: "Om Sai Dental Clinic Front" },
      { src: "/images/clinic-treatment1.jpeg", alt: "Treatment Room" },
      { src: "/images/clinic-treatment2.jpeg", alt: "Modern Treatment Suite" },
      { src: "/images/patient-smile.jpeg", alt: "Happy Patient" }
    ],
    contact: {
      phones: ["+91 70097 65037"],
      timings: "Monday–Sunday, 10:30 AM – 8:00 PM",
      address: "143/9, Gaushala Road, Kishangarh, Vasant Kunj, New Delhi - 110070",
      email: "Omsaidental.143.9@gmail.com",
      googleMapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.6499543149203!2d77.1676541!3d28.5201776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1fa0c44c3d19%3A0x3f01bf743317eced!2sOm%20Sai%20Dental%20%26%20Implant%20Centre%20%E2%80%93%20Dentist%20Near%20Me%20South%20Delhi!5e0!3m2!1sen!2sin!4v1779364461101!5m2!1sen!2sin",
      googleMapsLink: "https://www.google.com/maps/place/Om+Sai+Dental+%26+Implant+Centre+%E2%80%93+Dentist+Near+Me+South+Delhi/@28.5201776,77.1676541,17z"
    },
    usps: [
      "Specialist-led treatments",
      "Painless implants & RCT",
      "No-cost EMI available",
      "Advanced technology & sterilization",
      "All specializations under one roof"
    ],
    pricing: {
      implant: "₹30,000 onwards*"
    },
    heroTitle: "Premium Painless Dentistry in Vasant Kunj",
    heroVideo: "/images/om%20saicliNIC1.mp4",
    reviews: [
      {
        name: "Priya Sharma",
        initials: "PS",
        date: "Recent",
        review: "Got my dental implants done by Dr. Aanchal — completely painless and the results look so natural. She’s a true specialist who explains every step and never rushes."
      },
      {
        name: "Rajeev Khanna",
        initials: "RK",
        date: "Recent",
        review: "Best dental clinic in the area. Spotless, friendly, and the no-cost EMI option made implant treatment affordable for me. Highly recommend Om Sai Dental."
      },
      {
        name: "Meera Patel",
        initials: "MP",
        date: "Recent",
        review: "My kids actually look forward to dental visits now! Dr. Aanchal is amazing with children — patient, gentle, and very thorough."
      },
      {
        name: "Suresh Iyer",
        initials: "SI",
        date: "Recent",
        review: "Root canal done in a single sitting. Zero pain, fair pricing, very professional. Modern equipment and a calm, hygienic atmosphere throughout."
      },
      {
        name: "Neha Gupta",
        initials: "NG",
        date: "Recent",
        review: "My smile makeover gave me so much confidence. Dr. Aanchal really listens — quality work, every step of the way. The crowns look completely natural."
      }
    ]
  }
};
