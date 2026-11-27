import type { PillarItem } from "@/types";

export const ABOUT_DATA = {
  eyebrow: "OUR PROMISE",
  title: "A Beacon of Clarity in UAE Company Formation.",
  image: {
    src: "/assets/first-section.png",
    alt: "Professional Emirati business advisor and international business executive in Dubai office",
    badge: "Dubai Head Office",
    captionTitle: "Bur Dubai Advisory Headquarters",
    captionAddress: "25, Blue Titan, City Centre Gubaiba, Bur Dubai",
  },
  paragraphs: [
    {
      beforeBold:
        "In an industry frequently clouded by undisclosed markups, unexpected surcharges, and prolonged administrative delays, ",
      bold: "Manara Global Business Solutions",
      afterBold:
        " operates as your direct, institutional corporate structuring partner.",
    },
    {
      beforeBold:
        "From our strategic Dubai headquarters in Bur Dubai, we help international entrepreneurs, e-commerce founders, and global investors establish compliant UAE entities quickly, securely, and cost-effectively.",
      bold: "",
      afterBold: "",
    },
  ],
};

export const ABOUT_PILLARS: PillarItem[] = [
  {
    number: "01",
    badgeColor: "royal",
    hoverBorder: "royal",
    title: "Trade License Issued Within 48 Hours",
    description:
      "Fast-track documentation pipeline and direct liaison with DED and Freezone authorities for expedited trade license issuance.",
  },
  {
    number: "02",
    badgeColor: "emerald",
    hoverBorder: "emerald",
    title: "Transparent Pricing & Zero Hidden Costs",
    description:
      "Every government fee, immigration clearance, and virtual office tariff is quoted upfront before contract execution. No hidden fees.",
  },
  {
    number: "03",
    badgeColor: "royal-deep",
    hoverBorder: "royal",
    title: "End-to-End Corporate, Banking & Visa Support",
    description:
      "Investor residence visas, Emirates ID VIP typing, medical fitness assistance, and pre-vetted corporate bank account onboarding.",
  },
];

