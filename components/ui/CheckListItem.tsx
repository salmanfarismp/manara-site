import { Icon } from "@/components/ui/Icon";

interface CheckListItemProps {
  text: string;
  variant?: "icon-check" | "glyph-check" | "dot";
  className?: string;
}

/** Consistent verification checklist row used across packages and services. */
export function CheckListItem({
  text,
  variant = "glyph-check",
  className = "",
}: CheckListItemProps) {
  return (
    <li className={`flex items-center gap-2 ${className}`}>
      {variant === "icon-check" && (
        <Icon
          name="check-circle"
          className="w-[18px] h-[18px] text-emerald shrink-0"
        />
      )}
      {variant === "glyph-check" && (
        <span className="text-emerald font-bold" aria-hidden="true">
          ✓
        </span>
      )}
      {variant === "dot" && (
        <span className="text-emerald font-bold" aria-hidden="true">
          •
        </span>
      )}
      <span>{text}</span>
    </li>
  );
}

