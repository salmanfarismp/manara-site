import type { FooterServiceLink, SocialLink } from "@/types";

export const FOOTER_DATA = {
  mission:
    "Manara Global Business Solutions is a licensed Corporate Service Provider (CSP) based in Dubai, providing streamlined Mainland and Freezone company formation, certificate attestation, and residency advisory.",
  servicesHeading: "Services",
  officeHeading: "Bur Dubai Advisory Office",
  address: "25, Blue Titan, City Centre Gubaiba, Bur Dubai, Dubai, UAE",
  phones: ["+971 055 387 2548", "+971 055 387 2584"],
  websiteLabel: "www.manaraglobalcsp.com",
  websiteHref: "https://www.manaraglobalcsp.com",
  socialHandle: "Social Handles: @manaraglobalcsp",
  copyright: "© 2026 Manara Global Business Solutions. All rights reserved.",
  legalLinks: [
    { label: "Privacy Policy", href: "#contact" },
    { label: "Terms of Service", href: "#contact" },
  ],
};

export const FOOTER_SERVICES: FooterServiceLink[] = [
  { label: "1 Visa Business Package (AED 6,999)", href: "#packages" },
  { label: "Freezone & Mainland Setup (AED 3,500+)", href: "#services" },
  { label: "Certificate Attestation & Equivalency", href: "#services" },
];

export const FOOTER_SOCIALS: SocialLink[] = [
  {
    platform: "instagram",
    ariaLabel: "Manara Global on Instagram",
    href: "https://instagram.com/manaraglobalcsp",
    variant: "subtle",
  },
  {
    platform: "facebook",
    ariaLabel: "Manara Global on Facebook",
    href: "https://facebook.com/manaraglobalcsp",
    variant: "subtle",
  },
  {
    platform: "whatsapp",
    ariaLabel: "Chat with Manara Global on WhatsApp",
    href: "https://wa.me/971553872548",
    variant: "emerald",
  },
];

