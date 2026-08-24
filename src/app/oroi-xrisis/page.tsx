import type { Metadata } from "next";
import { termsOfUse } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: termsOfUse.title,
  alternates: { canonical: "/oroi-xrisis" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Νομικά" title={termsOfUse.title} crumbs={[{ label: "Αρχική", href: "/" }, { label: termsOfUse.title }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-2xl">
          <div className="flex flex-col gap-6">
            {termsOfUse.paragraphsGr.map((p, i) => (
              <Reveal key={i}>
                <p className="text-base leading-relaxed text-text-dim">{p}</p>
              </Reveal>
            ))}
            {termsOfUse.paragraphsEn.map((p, i) => (
              <Reveal key={i} delay={80}>
                <p className="text-base leading-relaxed text-text-dim">{p}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
