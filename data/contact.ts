import type { ContactDetail } from "@/types";

export const CONTACT_HEADER = {
  eyebrow: "Direct Advisory Desk",
  title: "Visit Our Bur Dubai Office",
  description:
    "We welcome entrepreneurs and founders for in-person strategy sessions regarding UAE mainland formation, freezone license selection, attestation, and residency.",
};

export const CONTACT_DETAILS: ContactDetail[] = [
  {
    icon: "location",
    iconColor: "royal",
    label: "Office Address",
    lines: [
      {
        text: "25, Blue Titan, City Centre Gubaiba, Bur Dubai, Dubai, UAE",
        variant: "primary",
      },
    ],
  },
  {
    icon: "call",
    iconColor: "royal",
    label: "Direct Contact Numbers",
    lines: [
      {
        text: "+971 055 387 2548",
        href: "tel:+9710553872548",
        variant: "primary",
      },
      {
        text: "+971 055 387 2584",
        href: "tel:+9710553872584",
        variant: "primary",
      },
    ],
  },
  {
    icon: "language",
    iconColor: "royal",
    label: "Official Website",
    lines: [
      {
        text: "www.manaraglobalcsp.com",
        href: "https://www.manaraglobalcsp.com",
        isExternal: true,
        variant: "link",
      },
      {
        text: "Bur Dubai, Dubai, UAE",
        variant: "muted",
      },
    ],
  },
  {
    icon: "chat",
    iconColor: "emerald",
    label: "Direct WhatsApp Desk",
    lines: [
      {
        text: "Chat on WhatsApp (+971 055 387 2548)",
        href: "https://wa.me/971553872548",
        isExternal: true,
        variant: "emerald-link",
      },
    ],
  },
];

export const PACKAGE_OPTIONS = [
  "1 Visa Business Setup Package (AED 6,999)",
  "Freezone / Mainland Setup (From AED 3,500)",
  "Certificate Attestation & Equivalency",
];

