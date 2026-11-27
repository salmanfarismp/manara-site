import Image from "next/image";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Icon } from "@/components/ui/Icon";
import { HEADER_CTA, NAV_ITEMS } from "@/data/navigation";

/** Sticky top navigation bar with brand logo, anchor links, and primary CTA. */
export function Navbar() {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-hairline shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-8 py-3 relative">
        <a
          href="#"
          className="flex items-center shrink-0"
          aria-label="Manara Global Business Solutions Home"
        >
          <Image
            src="/assets/manara-logo.png"
            alt="Manara Global Business Solutions"
            width={180}
            height={56}
            priority
            className="h-12 md:h-14 w-auto object-contain block"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-9 text-[13px] font-medium text-slate-700"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-royal transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={HEADER_CTA.href}
            className="hidden xl:flex px-5 py-2.5 bg-royal hover:bg-royal-dark text-white text-[12px] font-semibold rounded-lg shadow-sm hover:shadow transition-all flex items-center gap-1.5"
          >
            <span>{HEADER_CTA.label}</span>
            <Icon name="arrow-right" className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>

          <MobileMenu
            items={NAV_ITEMS}
            ctaLabel={HEADER_CTA.label}
            ctaHref={HEADER_CTA.href}
          />
        </div>
      </div>
    </header>
  );
}

