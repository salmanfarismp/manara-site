import Image from "next/image";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { FOOTER_DATA, FOOTER_SERVICES, FOOTER_SOCIALS } from "@/data/footer";

/** Institutional royal-deep footer with company info, services, and Bur Dubai office details. */
export function Footer() {
  return (
    <footer className="w-full bg-royal-deep text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
        {/* Col 1: Logo & Mission */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-white px-4 py-3 rounded-lg inline-block shadow-md">
            <Image
              src="/assets/manara-logo.png"
              alt="MANARA Global Business Solutions"
              width={168}
              height={52}
              className="h-12 w-auto object-contain max-h-[52px]"
            />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            {FOOTER_DATA.mission}
          </p>
          <div className="flex items-center gap-3 pt-2">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors text-white ${"bg-white/10 hover:bg-emerald"}`}
              >
                <SocialIcon platform={social.platform} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Services */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-emerald-light">
            {FOOTER_DATA.servicesHeading}
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            {FOOTER_SERVICES.map((service) => (
              <li key={service.label}>
                <a
                  href={service.href}
                  className="hover:text-white transition-colors"
                >
                  {service.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Direct Dubai Contact */}
        <div className="md:col-span-5 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-emerald-light">
            {FOOTER_DATA.officeHeading}
          </h4>
          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-medium text-white">{FOOTER_DATA.address}</p>
            <p>
              Direct: <strong>{FOOTER_DATA.phones[0]}</strong> /{" "}
              <strong>{FOOTER_DATA.phones[1]}</strong>
            </p>
            <p>
              Web:{" "}
              <a
                href={FOOTER_DATA.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-light hover:underline"
              >
                {FOOTER_DATA.websiteLabel}
              </a>
            </p>
            <p className="text-[11px] text-slate-400">
              {FOOTER_DATA.socialHandle}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-400 gap-4">
        <p>{FOOTER_DATA.copyright}</p>
        <div className="flex items-center gap-6">
          {FOOTER_DATA.legalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
