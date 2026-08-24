"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { heroSlides } from "@/data/content";
import Container from "../ui/Container";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex(((next % heroSlides.length) + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, 6500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  const slide = heroSlides[index];

  return (
    <section
      className="relative h-[92svh] min-h-[600px] w-full overflow-hidden bg-ink text-white"
      aria-roledescription="carousel"
      aria-label="Προβεβλημένα προγράμματα"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} από ${heroSlides.length}`}
          aria-hidden={i !== index}
          className={clsx(
            "absolute inset-0 transition-opacity duration-[1200ms] ease-out",
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        </div>
      ))}

      <Container className="relative flex h-full flex-col justify-end pb-20 pt-40 sm:pb-28">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-yellow">{slide.hashtag}</p>
        <h1 className="mt-4 max-w-2xl text-balance font-display text-6xl uppercase leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
          {slide.headline}
        </h1>
        <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-text-inverse-dim sm:text-xl">
          {slide.tagline}
        </p>
        <div className="mt-9">
          <a
            href={slide.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-yellow px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink shadow-[0_16px_36px_-14px_rgba(244,196,0,0.7)] transition-all duration-300 hover:bg-yellow-deep"
          >
            {slide.ctaLabel}
            <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
              <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-8 z-10">
        <Container className="flex items-center gap-3">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Μετάβαση στο ${s.headline}`}
              aria-current={i === index}
              className="group flex h-8 flex-1 max-w-24 items-center"
            >
              <span className="h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                <span
                  className={clsx(
                    "block h-full rounded-full bg-yellow transition-[width] duration-300",
                    i === index ? "w-full" : "w-0 group-hover:w-1/4"
                  )}
                />
              </span>
            </button>
          ))}
        </Container>
      </div>
    </section>
  );
}
