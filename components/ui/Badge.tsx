import type { ReactNode } from "react";

type BadgeVariant =
  | "emerald-soft"
  | "emerald-solid"
  | "royal-surface"
  | "royal-solid"
  | "navy-solid";

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  "emerald-soft": "bg-emerald-soft text-emerald",
  "emerald-solid": "bg-emerald text-white",
  "royal-surface": "bg-royal-surface text-royal",
  "royal-solid": "bg-royal text-white",
  "navy-solid": "bg-navy-800 text-white",
};

/** Reusable status, pricing, and category badge primitive. */
export function Badge({
  variant = "royal-surface",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

