import clsx from "clsx";

export default function Eyebrow({
  children,
  className,
  inverse = false,
}: {
  children: string;
  className?: string;
  inverse?: boolean;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em]",
        inverse ? "text-yellow" : "text-yellow-deep",
        className
      )}
    >
      <span aria-hidden className={clsx("h-px w-8", inverse ? "bg-yellow" : "bg-yellow-deep")} />
      {children}
    </span>
  );
}
