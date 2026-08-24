import type { Metadata } from "next";
import { faqItems } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Συχνές ερωτήσεις για το GoRow Sport Studio Βόλος — τι να φέρεις, κρατήσεις, ακυρώσεις, παγώματα συνδρομής και ανανεώσεις.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Χρήσιμα" title="FAQ" crumbs={[{ label: "Αρχική", href: "/" }, { label: "FAQ" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-3xl">
          <Accordion items={faqItems} />
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
