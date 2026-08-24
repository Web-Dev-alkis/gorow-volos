import type { Metadata } from "next";
import { registrationPage as r } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: r.title,
  alternates: { canonical: "/eggrafi" },
};

export default function RegistrationPage() {
  return (
    <>
      <PageHero eyebrow="Χρήσιμα" title={r.title} crumbs={[{ label: "Αρχική", href: "/" }, { label: r.title }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-2xl">
          <Reveal>
            <h2 className="font-display text-2xl uppercase tracking-tight text-ink">{r.eventTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-text-dim">{r.period}</p>
          </Reveal>

          <Reveal delay={80} className="mt-8 flex flex-col gap-3">
            {r.notes.map((note, i) => (
              <p key={i} className="flex gap-2 text-sm leading-relaxed text-text-dim">
                <span aria-hidden>-</span>
                {note}
              </p>
            ))}
          </Reveal>

          <Reveal delay={140} className="mt-8 rounded-xl border border-yellow-deep/30 bg-yellow-soft p-5">
            <p className="text-sm font-semibold text-ink">{r.warning}</p>
          </Reveal>

          <Reveal delay={200} className="mt-10">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-text-dim">{r.categoriesHeading}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {r.categories.map((c) => (
                <li key={c.name} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-medium text-ink">{c.name}</span>
                  <span className="text-text-dim">{c.distances}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260} className="mt-10">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-text-dim">{r.perksHeading}</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {r.perks.map((perk, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-text-dim">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-deep" />
                  {perk}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={320} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={r.athleteRegistrationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-line-strong px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-yellow-deep hover:text-yellow-deep"
            >
              {r.athleteRegistrationLabel}
            </a>
            <a
              href={r.teamRegistrationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-line-strong px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-yellow-deep hover:text-yellow-deep"
            >
              {r.teamRegistrationLabel}
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
