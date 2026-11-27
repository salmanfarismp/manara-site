interface SectionHeaderProps {
  eyebrow: string;
  eyebrowVariant?: "royal-text" | "emerald-pill";
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  className?: string;
}

/** Standardized centered section header with eyebrow, headline, and subtitle. */
export function SectionHeader({
  eyebrow,
  eyebrowVariant = "royal-text",
  title,
  subtitle,
  maxWidthClass = "max-w-2xl",
  className = "mb-14",
}: SectionHeaderProps) {
  return (
    <div className={`text-center ${maxWidthClass} mx-auto ${className}`}>
      {eyebrowVariant === "emerald-pill" ? (
        <span className="bg-emerald text-white px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider inline-block mb-3">
          {eyebrow}
        </span>
      ) : (
        <span className="text-xs uppercase font-extrabold text-royal tracking-[0.2em] block mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 text-sm sm:text-base font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}

