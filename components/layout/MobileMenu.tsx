"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { NavItem } from "@/types";

interface MobileMenuProps {
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}

/** Client-side responsive navigation drawer for viewports below xl. */
export function MobileMenu({ items, ctaLabel, ctaHref }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="p-2 rounded-lg border border-hairline text-navy-900 hover:bg-ice transition-colors"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="absolute top-full left-0 right-0 bg-white border-b border-hairline shadow-lg px-6 py-4 flex flex-col gap-3 z-50"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="py-2 text-sm font-medium text-slate-700 hover:text-royal transition-colors border-b border-hairline/60 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href={ctaHref}
            onClick={() => setIsOpen(false)}
            className="mt-1 py-2.5 px-4 bg-royal hover:bg-royal-dark text-white text-xs font-semibold rounded-lg text-center transition-colors"
          >
            {ctaLabel}
          </a>
        </nav>
      )}
    </div>
  );
}

