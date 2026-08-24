"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import clsx from "clsx";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
  inverse?: boolean;
  className?: string;
};

export default function Button({ href, children, variant = "solid", inverse = false, className }: ButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0)";
  };

  const buttonClassName = clsx(
    "group relative inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] transition-[transform,background-color,color,box-shadow] duration-300 ease-out will-change-transform",
    variant === "solid" &&
      "bg-yellow text-ink shadow-[0_14px_30px_-14px_rgba(244,196,0,0.7)] hover:bg-yellow-deep hover:shadow-[0_18px_36px_-12px_rgba(244,196,0,0.75)]",
    variant === "outline" &&
      (inverse
        ? "border border-white/35 text-white hover:border-yellow hover:text-yellow"
        : "border border-ink/25 text-ink hover:border-yellow-deep hover:text-yellow-deep"),
    variant === "ghost" && (inverse ? "text-white hover:text-yellow" : "text-ink hover:text-yellow-deep"),
    className
  );

  const content = (
    <>
      <span>{children}</span>
      <svg
        aria-hidden
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="transition-transform duration-300 ease-out group-hover:translate-x-1"
      >
        <path
          d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );

  const isInternal = href.startsWith("/");
  const externalProps = isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" };

  if (isInternal) {
    return (
      <Link ref={ref} href={href} onMouseMove={handleMove} onMouseLeave={handleLeave} className={buttonClassName}>
        {content}
      </Link>
    );
  }

  return (
    <a ref={ref} href={href} onMouseMove={handleMove} onMouseLeave={handleLeave} className={buttonClassName} {...externalProps}>
      {content}
    </a>
  );
}
