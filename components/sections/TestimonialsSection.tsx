import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS_HEADER, TESTIMONIALS_LIST } from "@/data/testimonials";

/** 2-column editorial client endorsements section. */
export function TestimonialsSection() {
  return (
    <section className="w-full py-24 bg-white border-t border-hairline">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow={TESTIMONIALS_HEADER.eyebrow}
          eyebrowVariant="royal-text"
          title={TESTIMONIALS_HEADER.title}
          maxWidthClass="max-w-xl"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {TESTIMONIALS_LIST.map((item) => (
            <blockquote
              key={item.id}
              className={`bg-ice p-8 rounded-xl border border-hairline border-l-4 shadow-sm ${
                item.borderAccent === "emerald"
                  ? "border-l-emerald"
                  : "border-l-royal"
              }`}
            >
              <p className="text-base sm:text-lg text-navy-900 font-normal leading-relaxed italic mb-6">
                {item.quote}
              </p>
              <footer className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full text-white flex items-center justify-center font-bold text-sm shrink-0 ${
                    item.avatarColor === "royal" ? "bg-royal" : "bg-emerald"
                  }`}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div>
                  <cite className="not-italic block text-sm font-bold text-navy-900">
                    {item.author}
                  </cite>
                  <span className="block text-xs text-slate-500 font-normal">
                    {item.role}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

