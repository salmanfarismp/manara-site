import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "emerald";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-royal hover:bg-royal-dark text-white shadow-sm hover:shadow transition-all",
  emerald:
    "bg-emerald hover:bg-emerald-dark text-white shadow-md transition-all",
};

/** Renders either a styled anchor link or button using semantic design tokens. */
export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-lg transition-all ${VARIANT_CLASSES[variant]} ${className}`;

  if (typeof props.href === "string") {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={href} className={baseClasses} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={baseClasses} {...buttonRest}>
      {children}
    </button>
  );
}

