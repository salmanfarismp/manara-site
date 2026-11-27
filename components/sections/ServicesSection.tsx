import { Badge } from "@/components/ui/Badge";
import { CheckListItem } from "@/components/ui/CheckListItem";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICES_HEADER, SERVICES_LIST } from "@/data/services";

/** 3-column Comprehensive Corporate Solutions directory. */
export function ServicesSection() {
  return (
    <section className="w-full py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow={SERVICES_HEADER.eyebrow}
          eyebrowVariant="royal-text"
          title={SERVICES_HEADER.title}
          subtitle={SERVICES_HEADER.subtitle}
          maxWidthClass="max-w-2xl"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service) => {
            const cardClasses = service.featured
              ? "bg-emerald-soft/10 border-2 border-emerald/50 p-8 rounded-xl shadow-sm hover:border-emerald hover:shadow-lg transition-all flex flex-col justify-between group"
              : "bg-white border border-hairline p-8 rounded-xl hover:border-royal hover:shadow-lg transition-all flex flex-col justify-between group";

            const numberClasses = service.featured
              ? "w-8 h-8 rounded-md bg-emerald text-white flex items-center justify-center font-extrabold text-sm"
              : "w-8 h-8 rounded-md bg-royal-surface text-royal flex items-center justify-center font-extrabold text-sm group-hover:bg-royal group-hover:text-white transition-colors";

            const ctaClasses = service.featured
              ? "text-xs font-bold text-emerald hover:text-emerald-dark transition-colors flex items-center justify-between"
              : "text-xs font-bold text-royal group-hover:text-emerald transition-colors flex items-center justify-between";

            return (
              <div key={service.number} className={cardClasses}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={numberClasses}>{service.number}</span>
                    <Badge
                      variant={service.badgeVariant}
                      className="text-[11px] uppercase px-2.5 py-0.5 rounded"
                    >
                      {service.badgeText}
                    </Badge>
                  </div>

                  <h3
                    className={`text-xl font-bold text-navy-900 ${
                      service.subtitle ? "mb-1" : "mb-2"
                    }`}
                  >
                    {service.title}
                  </h3>

                  {service.subtitle && (
                    <p className="text-xs font-bold text-emerald mb-3">
                      {service.subtitle}
                    </p>
                  )}

                  {service.description && (
                    <p className="text-slate-600 text-sm leading-relaxed font-normal mb-4">
                      {service.description}
                    </p>
                  )}

                  <ul
                    className={`${
                      service.bulletStyle === "dot" ? "space-y-2" : "space-y-1.5"
                    } text-xs text-slate-600 font-medium`}
                  >
                    {service.items.map((item) => (
                      <CheckListItem
                        key={item}
                        text={item}
                        variant={
                          service.bulletStyle === "dot" ? "dot" : "glyph-check"
                        }
                      />
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline">
                  <a
                    href={service.ctaHref}
                    target={service.isExternal ? "_blank" : undefined}
                    rel={service.isExternal ? "noopener noreferrer" : undefined}
                    className={ctaClasses}
                  >
                    <span>{service.ctaLabel}</span>
                    <Icon name="arrow-right" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

