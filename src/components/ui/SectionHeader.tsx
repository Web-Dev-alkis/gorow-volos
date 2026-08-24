import clsx from "clsx";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  inverse = false,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  inverse?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow inverse={inverse} className={align === "center" ? "justify-center" : undefined}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={clsx(
            "mt-4 text-balance font-display text-4xl uppercase leading-[1.05] tracking-tight sm:text-5xl",
            inverse ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={140}>
          <p className={clsx("mt-5 text-lg leading-relaxed", inverse ? "text-text-inverse-dim" : "text-text-dim")}>
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
