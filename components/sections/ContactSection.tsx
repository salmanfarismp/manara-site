import { ConsultationForm } from "@/components/sections/ConsultationForm";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_DETAILS, CONTACT_HEADER } from "@/data/contact";

/** Direct consultation & Bur Dubai advisory office contact section. */
export function ContactSection() {
  return (
    <section
      className="w-full bg-ice py-24 border-t border-hairline"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Side: Office & Contacts */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-royal-surface text-royal text-xs font-bold uppercase tracking-widest">
            {CONTACT_HEADER.eyebrow}
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
            {CONTACT_HEADER.title}
          </h2>

          <p className="text-slate-600 text-sm leading-relaxed font-normal">
            {CONTACT_HEADER.description}
          </p>

          <div className="space-y-4 pt-2 text-xs text-navy-800 divide-y divide-hairline">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className="pt-3 flex items-start gap-3">
                <Icon
                  name={detail.icon}
                  className={`w-[18px] h-[18px] shrink-0 mt-0.5 ${
                    detail.iconColor === "emerald"
                      ? "text-emerald"
                      : "text-royal"
                  }`}
                />
                <div>
                  <span className="uppercase tracking-widest text-slate-400 font-bold block mb-1">
                    {detail.label}
                  </span>
                  {detail.lines.map((line) => {
                    if (line.href && line.variant === "emerald-link") {
                      return (
                        <a
                          key={line.text}
                          href={line.href}
                          target={line.isExternal ? "_blank" : undefined}
                          rel={
                            line.isExternal ? "noopener noreferrer" : undefined
                          }
                          className="inline-flex items-center gap-1.5 text-emerald font-bold text-sm hover:underline"
                        >
                          <span>{line.text}</span>
                          <Icon name="arrow-right" className="w-3 h-3" />
                        </a>
                      );
                    }

                    if (line.href && line.variant === "link") {
                      return (
                        <a
                          key={line.text}
                          href={line.href}
                          target={line.isExternal ? "_blank" : undefined}
                          rel={
                            line.isExternal ? "noopener noreferrer" : undefined
                          }
                          className="font-bold text-royal hover:underline block text-sm"
                        >
                          {line.text}
                        </a>
                      );
                    }

                    if (line.href) {
                      return (
                        <a
                          key={line.text}
                          href={line.href}
                          className="block font-bold text-navy-900 text-sm hover:text-royal transition-colors"
                        >
                          {line.text}
                        </a>
                      );
                    }

                    if (line.variant === "muted") {
                      return (
                        <span
                          key={line.text}
                          className="text-slate-500 text-xs font-medium"
                        >
                          {line.text}
                        </span>
                      );
                    }

                    return (
                      <p
                        key={line.text}
                        className="font-bold text-navy-900 text-sm"
                      >
                        {line.text}
                      </p>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Consultation Form */}
        <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl border border-hairline shadow-md">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}

