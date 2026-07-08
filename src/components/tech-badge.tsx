import { getTechIcon } from "@/data/tech-icon-map";

type TechBadgeProps = {
  name: string;
  /** md = skill chips (Tech stack), sm = project tech tags */
  size?: "md" | "sm";
};

/** Neutral chip with a brand-colored technology icon. */
export function TechBadge({ name, size = "md" }: TechBadgeProps) {
  const { icon, color } = getTechIcon(name);
  const sizing =
    size === "md"
      ? "gap-2 rounded-lg px-3 py-1.5 text-[13px]"
      : "gap-1.5 rounded-md px-2 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center border border-border bg-background font-mono transition-colors hover:border-accent/40 ${sizing}`}
    >
      <i
        aria-hidden
        className={`${icon} ${size === "md" ? "text-base" : "text-sm"} leading-none`}
        style={color ? { color } : undefined}
      />
      {name}
    </span>
  );
}
