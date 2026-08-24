import clsx from "clsx";
import type { ElementType, ReactNode } from "react";

export default function Container({
  children,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  return <Tag className={clsx("mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-10", className)}>{children}</Tag>;
}
