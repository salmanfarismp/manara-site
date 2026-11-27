import { CheckListItem } from "@/components/ui/CheckListItem";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  COMPARISON_HEADER,
  FEATURED_PACKAGE,
  JURISDICTION_OPTIONS,
  PACKAGES_HEADER,
} from "@/data/packages";

/** Featured 1-Visa AED 6,999 spotlight and Freezone vs Mainland comparative advisory. */
export function PackagesSection() {
  return (
    <section
      className="w-full py-20 bg-royal-surface border-y border-royal/10"
      id="packages"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow={PACKAGES_HEADER.eyebrow}
          eyebrowVariant="emerald-pill"
          title={PACKAGES_HEADER.title}
          subtitle={PACKAGES_HEADER.subtitle}
          maxWidthClass="max-w-3xl"
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Prominent 1-Visa Package */}
          <div className="lg:col-span-5 bg-white rounded-2xl shadow-xl border-2 border-emerald p-8 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -right-12 -top-12 w-36 h-36 bg-emerald/10 rounded-full pointer-events-none"
              aria-hidden="true"
            />

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald text-white text-[11px] font-bold uppercase tracking-wider mb-4">
                <Icon name="bolt" className="w-3.5 h-3.5" />
                <span>{FEATURED_PACKAGE.badge}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">
                {FEATURED_PACKAGE.title}
              </h3>

              <div className="mt-4 flex items-baseline gap-2 pb-4 border-b border-hairline">
                <span className="text-xs uppercase text-slate-500 font-bold">
                  {FEATURED_PACKAGE.pricePrefix}
                </span>
                <span className="text-4xl sm:text-5xl font-extrabold text-emerald">
                  {FEATURED_PACKAGE.price}
                </span>
              </div>

              <ul className="mt-6 space-y-3.5 text-sm text-navy-900 font-medium">
                {FEATURED_PACKAGE.features.map((feature) => (
                  <CheckListItem
                    key={feature}
                    text={feature}
                    variant="icon-check"
                    className="gap-3"
                  />
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-hairline">
              <a
                href={FEATURED_PACKAGE.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-emerald hover:bg-emerald-dark text-white text-center font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>{FEATURED_PACKAGE.ctaLabel}</span>
                <Icon name="arrow-right" className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
              <span className="block text-center text-[11px] text-slate-400 mt-2 font-medium">
                {FEATURED_PACKAGE.footnote}
              </span>
            </div>
          </div>

          {/* Freezone vs Mainland Side-by-Side */}
          <div
            className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-hairline p-8 flex flex-col justify-between scroll-mt-24"
            id="freezone-mainland"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs uppercase font-extrabold text-royal tracking-widest">
                  {COMPARISON_HEADER.eyebrow}
                </span>
                <span className="bg-royal-surface text-royal text-xs font-bold px-3 py-1 rounded">
                  {COMPARISON_HEADER.pill}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-6">
                {COMPARISON_HEADER.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {JURISDICTION_OPTIONS.map((option) => (
                  <div
                    key={option.id}
                    className={`bg-ice rounded-xl p-5 border flex flex-col justify-between ${
                      option.borderVariant === "royal"
                        ? "border-royal/20"
                        : "border-slate-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4
                          className={`font-extrabold text-lg ${
                            option.titleColor === "royal"
                              ? "text-royal"
                              : "text-navy-900"
                          }`}
                        >
                          {option.title}
                        </h4>
                        <span
                          className={`text-[11px] text-white font-bold px-2 py-0.5 rounded ${
                            option.badgeVariant === "royal"
                              ? "bg-royal"
                              : "bg-navy-800"
                          }`}
                        >
                          {option.badgeText}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 mb-4 font-normal">
                        {option.description}
                      </p>

                      <ul className="space-y-2 text-xs text-navy-800 font-medium">
                        {option.features.map((feat) => (
                          <CheckListItem
                            key={feat}
                            text={feat}
                            variant="glyph-check"
                          />
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 pt-3 border-t border-hairline">
                      <a
                        href={option.ctaHref}
                        className={`text-xs font-bold transition-colors flex items-center gap-1 ${
                          option.ctaColor === "royal"
                            ? "text-royal hover:text-emerald"
                            : "text-navy-900 hover:text-royal"
                        }`}
                      >
                        <span>{option.ctaLabel}</span>
                        <Icon name="arrow-right" className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-medium">
                {COMPARISON_HEADER.footerPrompt}
              </span>
              <a
                href={COMPARISON_HEADER.footerCtaHref}
                className="text-xs font-bold text-royal hover:underline flex items-center gap-1"
              >
                <span>{COMPARISON_HEADER.footerCtaLabel}</span>
                <Icon name="arrow-right" className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

