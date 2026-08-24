import type { Metadata } from "next";
import Link from "next/link";
import { gdprTools, contact } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: gdprTools.title,
  alternates: { canonical: "/ergalia-gdpr" },
};

export default function GdprToolsPage() {
  return (
    <>
      <PageHero eyebrow="Νομικά" title={gdprTools.title} crumbs={[{ label: "Αρχική", href: "/" }, { label: gdprTools.title }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-xl">
          <Reveal>
            <p className="text-base leading-relaxed text-text-dim">
              Για να ασκήσεις τα δικαιώματά σου σχετικά με τα προσωπικά σου δεδομένα (πρόσβαση, διόρθωση, διαγραφή και
              τα υπόλοιπα δικαιώματα που περιγράφονται στην{" "}
              <Link href="/politiki-aporritou-kai-cookies" className="font-semibold text-ink hover:text-yellow-deep">
                Πολιτική Απορρήτου και Cookies
              </Link>
              ), επικοινώνησε μαζί μας απευθείας στο{" "}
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
