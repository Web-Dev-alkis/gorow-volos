import type { Metadata } from "next";
import Link from "next/link";
import { accessories } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: accessories.title,
  alternates: { canonical: "/axesouar" },
};

export default function AccessoriesPage() {
  return (
    <>
      <PageHero eyebrow="Κατάστημα" title={accessories.title} crumbs={[{ label: "Αρχική", href: "/" }, { label: accessories.title }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-xl">
          <Reveal>
            <p className="text-base leading-relaxed text-text-dim">{accessories.noProductsLabel}</p>
          </Reveal>
          <Reveal delay={80} className="mt-6">
            <Link
              href="/paroxes"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-yellow-deep"
            >
              Δες τις παροχές μας →
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
