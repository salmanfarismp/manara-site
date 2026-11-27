export type IconName =
  | "arrow-right"
  | "verified"
  | "speed"
  | "public"
  | "account-balance"
  | "bolt"
  | "check-circle"
  | "verified-user"
  | "price-check"
  | "domain"
  | "location"
  | "call"
  | "language"
  | "chat";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroFeature {
  icon: IconName;
  iconColor: "emerald" | "royal";
  label: string;
}

export interface TrustBarItem {
  icon: IconName;
  iconColor: "emerald" | "royal";
  title: string;
  subtitle: string;
}

export interface PillarItem {
  number: string;
  badgeColor: "royal" | "emerald" | "royal-deep";
  hoverBorder: "royal" | "emerald";
  title: string;
  description: string;
}

export interface FeaturedPackage {
  badge: string;
  title: string;
  pricePrefix: string;
  price: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  footnote: string;
}

export interface JurisdictionOption {
  id: "freezone" | "mainland";
  title: string;
  badgeText: string;
  badgeVariant: "royal" | "navy";
  titleColor: "royal" | "navy";
  borderVariant: "royal" | "slate";
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaColor: "royal" | "navy";
}

export interface ServiceItem {
  number: string;
  badgeText: string;
  badgeVariant: "emerald-soft" | "emerald-solid" | "royal-surface";
  featured?: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  items: string[];
  bulletStyle: "check" | "dot";
  ctaLabel: string;
  ctaHref: string;
  isExternal?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  initials: string;
  avatarColor: "royal" | "emerald";
  borderAccent: "emerald" | "royal";
  author: string;
  role: string;
}

export interface ContactDetail {
  icon: IconName;
  iconColor: "royal" | "emerald";
  label: string;
  lines: Array<{
    text: string;
    href?: string;
    isExternal?: boolean;
    variant?: "primary" | "link" | "emerald-link" | "muted";
  }>;
}

export interface FooterServiceLink {
  label: string;
  href: string;
}

export type SocialPlatform = "instagram" | "facebook" | "whatsapp";

export interface SocialLink {
  platform: SocialPlatform;
  ariaLabel: string;
  href: string;
  variant: "subtle" | "emerald";
}

