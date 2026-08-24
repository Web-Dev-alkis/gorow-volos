import { valueProps, bookingUrl, bookingPilatesUrl } from "@/data/content";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

const hrefFor = (index: number) => (index === 0 ? bookingUrl : bookingPilatesUrl);

export default function ValueProps() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <Container>
        <SectionHeader eyebrow="GoRow" title="Γιατί GoRow" />
        <ul className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-3">
          {valueProps.map((item, i) => (
            <Reveal key={item.title} as="li" delay={i * 100}>
              <span className="font-display text-sm text-yellow-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-tight text-ink">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-dim">{item.description}</p>
              <a
                href={hrefFor(i)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:text-yellow-deep"
              >
                {item.ctaLabel}
                <svg aria-hidden width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
