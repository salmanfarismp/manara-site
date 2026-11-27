import Image from "next/image";
import { ABOUT_DATA, ABOUT_PILLARS } from "@/data/about";

/** Editorial "Who We Are" & The Manara Standard 3-pillar guarantee section. */
export function AboutSection() {
  return (
    <section className="w-full py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Architectural Portrait Image */}
        <div className="lg:col-span-5">
          <div className="relative border-4 border-white shadow-xl rounded-xl overflow-hidden bg-slate-100 aspect-[4/3]">
            <Image
              src={ABOUT_DATA.image.src}
              alt={ABOUT_DATA.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-light block mb-1">
                {ABOUT_DATA.image.badge}
              </span>
              <p className="font-bold text-base leading-snug">
                {ABOUT_DATA.image.captionTitle}
              </p>
              <p className="text-xs text-slate-200 mt-0.5">
                {ABOUT_DATA.image.captionAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Copy & Pillars */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-royal-surface text-royal text-xs font-bold uppercase tracking-widest mb-3">
            {ABOUT_DATA.eyebrow}
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 leading-tight mb-6">
            {ABOUT_DATA.title}
          </h2>

          <div className="space-y-4 text-[15px] sm:text-[16px] text-slate-600 leading-relaxed font-normal mb-8">
            {ABOUT_DATA.paragraphs.map((p, index) => (
              <p key={index}>
                {p.beforeBold}
                {p.bold && <strong>{p.bold}</strong>}
                {p.afterBold}
              </p>
            ))}
          </div>

          {/* 3 Pillars Aligned with Brochure Guarantees */}
          <div className="space-y-4 border-t border-hairline pt-6">
            {ABOUT_PILLARS.map((pillar) => {
              const badgeBg =
                pillar.badgeColor === "emerald"
                  ? "bg-emerald"
                  : pillar.badgeColor === "royal-deep"
                    ? "bg-royal-deep"
                    : "bg-royal";
              const hoverBorder =
                pillar.hoverBorder === "emerald"
                  ? "hover:border-emerald/40"
                  : "hover:border-royal/30";

              return (
                <div
                  key={pillar.number}
                  className={`flex items-start gap-4 p-4 rounded-lg bg-ice border border-hairline ${hoverBorder} transition-all`}
                >
                  <span
                    className={`w-8 h-8 rounded-full ${badgeBg} text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5`}
                  >
                    {pillar.number}
                  </span>
                  <div>
                    <h4 className="font-bold text-navy-900 text-base">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-slate-600 font-normal mt-1">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

