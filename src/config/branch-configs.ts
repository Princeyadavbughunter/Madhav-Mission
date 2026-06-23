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
  hyderabad: {
    slug: 'hyderabad',
    name: 'Hyderabad',
    doctors: [
      {
        name: "Dr. Balaji Gupta",
        title: "Implantologist — Multi-Specialty Advanced Implant Dentistry",
        image: "/images/dr-balaji.jpeg",
        description: "Dr. Balaji Gupta is a specialist Implantologist with over 16 years of clinical experience in advanced implant dentistry. He leads Balaji's Best Dental – Infinity Implant Studio in Jeedimetla, Hyderabad, as a technology-driven, specialist-led centre offering immediate-loading implants, full-mouth rehabilitation and painless, sedation-assisted treatment — supported by in-house CBCT and a fully digital workflow.",
        highlights: [
          "16+ years in advanced implant dentistry",
          "Immediate loading implants — fixed teeth in 3 days",
          "In-house CBCT & intraoral scanner",
          "Sedation dentistry for painless treatment"
        ],
        footer: "Every implant case is personally planned by Dr. Balaji using a fully digital workflow — backed by a multi-specialty team of endodontists, orthodontists, pediatric and maxillofacial specialists, all under one roof."
      }
    ],
    clinicImages: [
      { src: "/images/clinic-treatment1.jpeg", alt: "Treatment Room" },
      { src: "/images/clinic-treatment2.jpeg", alt: "Modern Treatment Suite" },
      { src: "/images/patient-smile.jpeg", alt: "Happy Patient" }
    ],
    contact: {
      phones: ["+91 90590 37661"],
      timings: "Mon–Sat: 8 AM – 9 PM · Sun: 10 AM – 1 PM",
      address: "GLR Enclave, Opp. NCL Godavari Apartments | Beside TNR School, Jeedimetla Pipeline Road | Hyderabad – 500067",
      email: "balajibestdentalc@gmail.com",
      googleMapEmbed: "https://www.google.com/maps?q=Balaji%27s%20Best%20Dental%20Infinity%20Implant%20Studio%2C%20Jeedimetla%20Pipeline%20Road%2C%20Hyderabad%20500067&output=embed",
      googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Balaji%27s%20Best%20Dental%20Infinity%20Implant%20Studio%2C%20Jeedimetla%2C%20Hyderabad"
    },
    usps: [
      "Immediate loading implants — fixed teeth in 3 days",
      "Painless treatment with sedation dentistry",
      "In-house CBCT & digital implant workflow",
      "Multi-specialty specialists under one roof",
      "Specialist-led implantology — 16+ years"
    ],
    pricing: {
      implant: "₹40,000 onwards*"
    },
    heroTitle: "Restore Your Smile with Advanced Dental Implants in Hyderabad",
    heroVideo: "/implant.mp4",
    reviews: [
      {
        name: "Dusari Pavan Kumar",
        initials: "D",
        title: "Highly Recommended Dentist!",
        meta: "Local Guide · 5 reviews · 10 photos · 5 months ago",
        review: "I would like to sincerely appreciate Dr. Balaji for his excellent dental care. He is extremely polite, caring, and very skilled, especially when it comes to dental implants. My wife recently underwent an implant procedure at his clinic, and the entire experience was smooth and comfortable. The treatment was done with great expertise, and she recovered well without any issues. Another big advantage is that Dr. Balaji ensures minimal visits and shorter treatment duration compared to many other hospitals, which really helped us. Overall, we are very happy with the service and strongly recommend Dr. Balaji for anyone looking for a reliable and expert dentist."
      },
      {
        name: "Srilakshmi Cherukuri",
        initials: "S",
        title: "One Stop Solution for All Dental Problems",
        meta: "Local Guide · 8 reviews · 2 months ago",
        review: "I got my implant placement done by Dr. Balaji garu in a very comfortable and painless way. He is extremely good, caring and very skilled especially with dental implants. I would like to sincerely thank Dr Balaji sir for his excellent dental care. My 2 kids underwent aligner treatment in this clinic — the experience was excellent. The staff will do good follow up at our comfortable time. Overall, we are happy with the service and strongly recommend Balaji Dental Clinic for various dental problems."
      },
      {
        name: "Ashwin Tanneru",
        initials: "A",
        title: "Best Experience",
        meta: "5 reviews · 7 photos · 5 months ago",
        review: "I couldn't be happier with my dental implant experience at Dr Balaji Best Dental clinic. From my very first visit, the doctor Balaji and team made me feel completely at ease with their friendly attitude and clear communication. Every stage of the process — consultation, surgery, and aftercare — was handled with the utmost professionalism and skill. The procedure was smooth and virtually painless. I was amazed at how precise and gentle the implant process was, and the recovery was much quicker than I expected. My new implant looks and feels incredibly natural, giving me back my confidence to smile. A big thank you to Dr Balaji and the entire team for their outstanding care and attention to detail. Truly a 5-star experience!"
      }
    ]
  }
};
