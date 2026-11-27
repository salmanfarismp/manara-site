import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import {
  HERO_ASSURANCES,
  HERO_DATA,
  HERO_HIGHLIGHTS,
  HERO_TRUST_BAR,
} from "@/data/hero";

/** Above-the-fold hero section with technical microgrid, floating offer card, and trust strip. */
export function HeroSection() {
  return (
    <section className="relative flex flex-col justify-center bg-white bg-microgrid border-b border-hairline overflow-hidden py-16 lg:py-20">
      <div
        className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Copy & Trust Signals */}
          <div className="lg:col-span-7 flex flex-col items-start">
           

            <span className="text-emerald uppercase tracking-wider text-xs sm:text-sm font-extrabold mb-3 block">
              {HERO_DATA.eyebrow}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-navy-900 leading-[1.15] tracking-tight mb-5">
              {HERO_DATA.headlinePrefix}
              <span className="text-emerald">{HERO_DATA.headlineHighlight}</span>
            </h1>

            <p className="text-base text-slate-600 font-normal leading-relaxed mb-8 max-w-xl">
              100% Foreign Ownership, guaranteed trade license delivery within{" "}
              <strong>48 hours</strong>, zero hidden fees, and seamless Freezone
              or Mainland incorporation. Tailored packages starting from{" "}
              <strong>AED 3,500</strong> to <strong>AED 6,999</strong> with
              full Investor Visa allocation.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8 w-full sm:w-auto text-sm font-medium text-navy-900">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <Icon
                    name={item.icon}
                    className={`w-4 h-4 ${
                      item.iconColor === "emerald"
                        ? "text-emerald"
                        : "text-royal"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 font-medium pt-5 border-t border-hairline w-full">
              {HERO_ASSURANCES.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <Icon
                    name={item.icon}
                    className={`w-4 h-4 ${
                      item.iconColor === "emerald"
                        ? "text-emerald"
                        : "text-royal"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white rounded-2xl shadow-xl border border-hairline overflow-hidden">
              <div className="relative h-[440px] w-full overflow-hidden">
                <Image
                  src={HERO_DATA.image.src}
                  alt={HERO_DATA.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Top Floating Guarantee Pill */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-hairline rounded-xl py-2.5 px-3.5 shadow-lg flex items-center gap-2.5">
                  <Icon name="bolt" className="w-5 h-5 text-emerald shrink-0" />
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-navy-900 leading-tight">
                      {HERO_DATA.topBadge.title}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {HERO_DATA.topBadge.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bottom Floating Offer Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-hairline rounded-xl p-4 shadow-xl">
                  <div className="flex items-center justify-between pb-2.5 border-b border-hairline">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald block">
                        {HERO_DATA.bottomCard.eyebrow}
                      </span>
                      <h4 className="text-xs font-extrabold text-navy-900 mt-0.5">
                        {HERO_DATA.bottomCard.title}
                      </h4>
                    </div>
                    <span className="bg-emerald text-white text-[10px] font-extrabold px-2.5 py-1 rounded">
                      {HERO_DATA.bottomCard.pill}
                    </span>
                  </div>
                  <div className="pt-2.5 text-[11px] text-slate-600 font-medium">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Icon
                        name="check-circle"
                        className="w-3.5 h-3.5 text-emerald shrink-0"
                      />
                      <span>{HERO_DATA.bottomCard.checkText}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 italic leading-snug">
                      {HERO_DATA.bottomCard.disclaimer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Trust Bar */}
      <div className="relative z-10 w-full bg-slate-100 border-t border-hairline mt-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 md:divide-x divide-hairline text-xs">
          {HERO_TRUST_BAR.map((item, idx) => (
            <div
              key={item.title}
              className={`py-2.5 md:py-0 flex items-center gap-3 ${
                idx === 0
                  ? "md:pr-6"
                  : idx === HERO_TRUST_BAR.length - 1
                    ? "md:pl-6"
                    : "md:px-6"
              }`}
            >
              <Icon
                name={item.icon}
                className={`w-6 h-6 shrink-0 ${
                  item.iconColor === "emerald" ? "text-emerald" : "text-royal"
                }`}
              />
              <div>
                <strong className="block text-navy-900 font-bold text-xs">
                  {item.title}
                </strong>
                <span className="text-slate-500 font-normal text-[11px]">
                  {item.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

