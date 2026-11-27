import type { ServiceItem } from "@/types";

export const SERVICES_HEADER = {
  eyebrow: "Comprehensive Corporate Solutions",
  title: "Everything You Need to Operate in Dubai",
  subtitle:
    "From trade licenses to sworn attestation and residency permits, executed with speed and transparency.",
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: "01",
    badgeText: "From AED 3,500",
    badgeVariant: "emerald-soft",
    title: "Freezone & Mainland Business Setup",
    description:
      "Trade License starting from AED 3,500. Form your company with 100% foreign ownership, flexible jurisdiction selection, and swift government clearances.",
    items: [
      "100% Foreign Ownership",
      "Freezone and Mainland options",
      "Fast-track documentation",
    ],
    bulletStyle: "check",
    ctaLabel: "Inquire About Setup",
    ctaHref: "#contact",
  },
  {
    number: "02",
    badgeText: "Featured Offer",
    badgeVariant: "emerald-solid",
    featured: true,
    title: "1 Visa Business Setup Package",
    description:
      "Just AED 6,999. Fast-track 48-hour trade license issuance, investor visa allocation, and comprehensive end-to-end setup assistance.",
    items: [
      "Trade License within 48 Hours",
      "1 Full Investor / Partner Visa",
      "Flexible office setup options",
    ],
    bulletStyle: "check",
    ctaLabel: "Claim AED 6,999 Package",
    ctaHref:
      "https://wa.me/971553872548?text=Hello%20Manara%20Global,%20I%20would%20like%20to%20claim%20the%201%20Visa%20Business%20Setup%20Package.",
    isExternal: true,
  },
  {
    number: "03",
    badgeText: "Attestation & Equivalency",
    badgeVariant: "royal-surface",
    title: "Certificate Attestation & Equivalency Services in UAE",
    subtitle: "Your Qualifications Deserve Global Recognition!",
    items: [
      "Educational Certificate Attestation",
      "School & University Certificate Attestation",
      "MOFA Attestation Assistance",
      "Document Verification Support",
      "Degree Equivalency / Recognition Assistance",
    ],
    bulletStyle: "dot",
    ctaLabel: "Get Attestation Quote",
    ctaHref: "#contact",
  },
];

