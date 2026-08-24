import type { Metadata } from "next";
import { shippingMethods, contact } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: shippingMethods.title,
  alternates: { canonical: "/tropoi-apostolis" },
};

export default function ShippingMethodsPage() {
  return (
    <>
      <PageHero eyebrow="Νομικά" title={shippingMethods.title} crumbs={[{ label: "Αρχική", href: "/" }, { label: shippingMethods.title }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-xl">
          <Reveal>
            <p className="text-base leading-relaxed text-text-dim">
              Δεν υπάρχει αυτή τη στιγμή δημοσιευμένη πληροφορία για τους τρόπους αποστολής. Για διευκρινίσεις,
              επικοινώνησε μαζί μας στο{" "}
              <a href={contact.phoneHref} className="font-semibold text-ink hover:text-yellow-deep">
                {contact.phone}
              </a>{" "}
              ή στο{" "}
              <a href={contact.emailHref} className="font-semibold text-ink hover:text-yellow-deep">
                {contact.email}
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
