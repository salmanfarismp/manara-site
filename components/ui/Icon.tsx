import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Gauge,
  Globe,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { IconName } from "@/types";

interface IconProps {
  name: IconName;
  className?: string;
  "aria-hidden"?: boolean;
}

const ICON_MAP = {
  "arrow-right": ArrowRight,
  verified: BadgeCheck,
  speed: Gauge,
  public: Globe,
  "account-balance": Landmark,
  bolt: Zap,
  "check-circle": CheckCircle2,
  "verified-user": ShieldCheck,
  "price-check": CircleDollarSign,
  domain: Building2,
  location: MapPin,
  call: Phone,
  language: Globe,
  chat: MessageCircle,
} as const;

/** Maps semantic icon identifiers to tree-shakable Lucide SVG icons. */
export function Icon({
  name,
  className = "w-4 h-4",
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  const LucideIcon = ICON_MAP[name];
  return <LucideIcon className={className} aria-hidden={ariaHidden} />;
}

