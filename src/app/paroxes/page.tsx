import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Παροχές",
  description:
    "Όλα τα προγράμματα του GoRow Sport Studio Βόλος: Engine Room Virtual, WOD, Functional, TRX, Glute and Core Bootcamp, Boxing, Weightlifting, Pilates.",
  alternates: { canonical: "/paroxes" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="GoRow Sport Studio" title="Παροχές" crumbs={[{ label: "Αρχική", href: "/" }, { label: "Παροχές" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.id} as="li" delay={(i % 3) * 90}>
                <Link
                  href={`/paroxes/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line p-7 transition-colors duration-300 hover:border-yellow-deep"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm text-yellow-deep">{String(i + 1).padStart(2, "0")}</span>
                      {service.icon && <Image src={service.icon} alt="" width={28} height={28} className="h-7 w-7 object-contain" />}
                    </div>
                    <h2 className="mt-4 font-display text-2xl uppercase tracking-tight text-ink">{service.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-text-dim">{service.description[0] ?? "Σύντομα διαθέσιμο."}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Περισσότερα
                    <svg aria-hidden width="12" height="12" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
