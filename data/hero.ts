import type { HeroFeature, TrustBarItem } from "@/types";

export const HERO_DATA = {
  liveBadge: "100% Foreign Ownership • Trade License Issued Within 48 Hours",
  eyebrow: "START SMART. INVEST LESS.",
  headlinePrefix: "Launch Your UAE Company Fast — Trade License From ",
  headlineHighlight: "AED 3,500",
  image: {
    src: "/assets/hero.png",
    alt: "Modern Dubai DIFC Skyline with Burj Khalifa",
  },
  topBadge: {
    title: "48-Hour Guarantee",
    subtitle: "Direct DED & Freezone Issuance",
  },
  bottomCard: {
    eyebrow: "Verified Offers",
    title: "Trade License From AED 3,500",
    pill: "Within 48 Hours",
    checkText: "100% Foreign Commercial Ownership",
    disclaimer:
      "Local trading and tax benefits are subject to applicable regulations.",
  },
};

export const HERO_HIGHLIGHTS: HeroFeature[] = [
  { icon: "verified", iconColor: "emerald", label: "Starting from AED 3,500" },
  { icon: "speed", iconColor: "royal", label: "Trade License Within 48 Hours" },
  { icon: "public", iconColor: "emerald", label: "100% Foreign Ownership" },
];

export const HERO_ASSURANCES: HeroFeature[] = [
  { icon: "verified", iconColor: "emerald", label: "Direct Authority Tariffs" },
  { icon: "speed", iconColor: "royal", label: "48-Hour Turnaround" },
  {
    icon: "account-balance",
    iconColor: "emerald",
    label: "Tier-1 Bank Assured",
  },
];

export const HERO_TRUST_BAR: TrustBarItem[] = [
  {
    icon: "verified-user",
    iconColor: "emerald",
    title: "Trade License in 48 Hours",
    subtitle: "Fast-track direct authority issuance",
  },
  {
    icon: "price-check",
    iconColor: "emerald",
    title: "Packages From AED 3,500",
    subtitle: "Affordable company setup options",
  },
  {
    icon: "public",
    iconColor: "emerald",
    title: "100% Foreign Ownership",
    subtitle: "No local sponsor required",
  },
  {
    icon: "domain",
    iconColor: "royal",
    title: "Bur Dubai Advisory HQ",
    subtitle: "25, Blue Titan, City Centre Gubaiba",
  },
];

