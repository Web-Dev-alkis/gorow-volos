import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/content";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

export default function ServicesGrid({ inverse = false }: { inverse?: boolean }) {
  return (
    <section className={inverse ? "bg-ink py-24 text-white sm:py-32" : "bg-paper py-24 sm:py-32"}>
      <Container>
        <SectionHeader eyebrow="Παροχές" title="Όλα τα προγράμματα" inverse={inverse} />
        <ul className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.id} as="li" delay={(i % 3) * 90}>
              <Link
                href={`/paroxes/${service.slug}`}
                className={
                  inverse
                    ? "group flex h-full flex-col justify-between rounded-2xl border border-line-inverse p-7 transition-colors duration-300 hover:border-yellow"
                    : "group flex h-full flex-col justify-between rounded-2xl border border-line p-7 transition-colors duration-300 hover:border-yellow-deep"
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={inverse ? "font-display text-sm text-yellow" : "font-display text-sm text-yellow-deep"}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {service.icon && (
                      <Image src={service.icon} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                    )}
                  </div>
                  <h3 className={inverse ? "mt-4 font-display text-2xl uppercase tracking-tight text-white" : "mt-4 font-display text-2xl uppercase tracking-tight text-ink"}>
                    {service.title}
                  </h3>
                  <p className={inverse ? "mt-3 text-sm leading-relaxed text-text-inverse-dim" : "mt-3 text-sm leading-relaxed text-text-dim"}>
                    {service.description[0] ?? "Σύντομα διαθέσιμο."}
                  </p>
                </div>
                <span
                  className={
                    inverse
                      ? "mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-yellow"
                      : "mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  }
                >
                  Περισσότερα
                  <svg
                    aria-hidden
                    width="12"
                    height="12"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
