import type { FeaturedPackage, JurisdictionOption } from "@/types";

export const PACKAGES_HEADER = {
  eyebrow: "Special Business Setup Offers",
  title: "Make Your Dream. Make Your Move!",
  subtitle:
    "Affordable, transparent, and completely unbundled packages designed for international startups, digital consultants, and regional business owners.",
};

export const FEATURED_PACKAGE: FeaturedPackage = {
  badge: "Make Your Dream. Make Your Move!",
  title: "1 VISA BUSINESS SETUP PACKAGE",
  pricePrefix: "JUST",
  price: "AED 6,999",
  features: [
    "Trade License Within 48 Hours",
    "Expert Business Setup Assistance",
    "1 Full Investor / Partner Residence Visa",
    "Flexible Office Options",
  ],
  ctaLabel: "Claim AED 6,999 Package",
  ctaHref:
    "https://wa.me/971553872548?text=Hello%20Manara%20Global,%20I%20am%20interested%20in%20the%201%20Visa%20Package%20for%20AED%206,999",
  footnote: "Be Your Own Boss in Dubai!",
};

export const COMPARISON_HEADER = {
  eyebrow: "Comparative Advisory",
  pill: "One Dream. Two Business Opportunities.",
  title: "FREEZONE OR MAINLAND?",
  footerPrompt: "Uncertain which jurisdiction fits your business activity?",
  footerCtaLabel: "Speak with an Advisor (+971 055 387 2548)",
  footerCtaHref: "tel:+9710553872548",
};

export const JURISDICTION_OPTIONS: JurisdictionOption[] = [
  {
    id: "freezone",
    title: "FREEZONE",
    badgeText: "From AED 3,500",
    badgeVariant: "royal",
    titleColor: "royal",
    borderVariant: "royal",
    description:
      "Ideal for entrepreneurs, startups, consultants and international businesses.",
    features: [
      "100% Foreign Ownership",
      "Affordable Setup Packages",
      "Flexible Office Options",
      "Visa & Non-Visa Packages",
      "Easy Company Formation",
    ],
    ctaLabel: "Explore Freezone Options",
    ctaHref: "#contact",
    ctaColor: "royal",
  },
  {
    id: "mainland",
    title: "MAINLAND (DED)",
    badgeText: "Local UAE Market",
    badgeVariant: "navy",
    titleColor: "navy",
    borderVariant: "slate",
    description:
      "Ideal for businesses targeting the UAE local market, retail shops and commercial establishments.",
    features: [
      "Direct Trade Across the Entire UAE",
      "Local Market & Retail Operations",
      "100% Foreign Commercial Ownership",
      "Flexible Office & Warehouse Licensing",
      "Direct DED Authority Processing",
    ],
    ctaLabel: "Explore Mainland Options",
    ctaHref: "#contact",
    ctaColor: "navy",
  },
];

