"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { navItems, accountLink, contact, bookingUrl } from "@/data/content";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 border-b border-line-inverse bg-ink/95 backdrop-blur-md transition-shadow duration-500",
          scrolled && "shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)]"
        )}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-6 py-4 md:px-8 xl:px-12">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="GoRow — Αρχική">
            <Image src="/images/logo.png" alt="GoRow" width={40} height={40} className="h-10 w-auto" priority />
            <span className="font-display text-lg uppercase tracking-widest text-white">
              Go<span className="text-yellow">Row</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-5 xl:flex">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={clsx(
                      "relative flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:text-yellow",
                      active ? "text-yellow" : "text-white"
                    )}
                  >
                    {item.label}
                    {active && <span aria-hidden className="h-1 w-1 rounded-full bg-yellow" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-4 xl:flex">
            <a
              href={accountLink.href}
              className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.1em] text-text-inverse-dim transition-colors duration-300 hover:text-yellow"
            >
              {accountLink.label}
            </a>
            <a
              href={contact.phoneHref}
              className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:text-yellow"
            >
              {contact.phone}
            </a>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-yellow px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink shadow-[0_10px_24px_-10px_rgba(244,196,0,0.6)] transition-all duration-300 hover:bg-yellow-deep"
            >
              Book your seat
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[6px] xl:hidden"
          >
            <span
              className={clsx(
                "h-px w-6 bg-white transition-all duration-300",
                open && "translate-y-[3.5px] rotate-45 bg-yellow"
              )}
            />
            <span
              className={clsx(
                "h-px w-6 bg-white transition-all duration-300",
                open && "-translate-y-[3.5px] -rotate-45 bg-yellow"
              )}
            />
          </button>
        </nav>
      </header>

      <div
        className={clsx(
          "fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-ink px-8 py-28 transition-all duration-500 xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1">
          {navItems.map((item, i) => {
            const active = isActive(pathname, item.href);
            return (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${i * 60 + 100}ms` : "0ms" }}
                className={clsx(
                  "overflow-hidden border-b border-line-inverse transition-all duration-500",
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                )}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={clsx("block py-4 font-display text-3xl uppercase", active ? "text-yellow" : "text-white")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-col gap-4">
          <a href={accountLink.href} className="text-sm font-semibold uppercase tracking-[0.2em] text-text-inverse-dim">
            {accountLink.label}
          </a>
          <a href={contact.phoneHref} className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
            {contact.phone}
          </a>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center rounded-full bg-yellow px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink"
          >
            Book your seat
          </a>
        </div>
      </div>
    </>
  );
}
