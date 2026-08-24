import type { Metadata } from "next";
import { bookingUrl, contact } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Πρόγραμμα",
  description: "Το ωρολόγιο πρόγραμμα μαθημάτων του GoRow Sport Studio Βόλος και online κρατήσεις θέσης.",
  alternates: { canonical: "/programma" },
};

export default function ProgramPage() {
  return (
    <>
      <PageHero eyebrow="Χρήσιμα" title="Πρόγραμμα" crumbs={[{ label: "Αρχική", href: "/" }, { label: "Πρόγραμμα" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-2xl">
          <Reveal>
            <p className="text-lg leading-relaxed text-text-dim">
              Το πλήρες ωρολόγιο πρόγραμμα και οι διαθέσιμες θέσεις ανά μάθημα ενημερώνονται σε πραγματικό χρόνο στο
              ημερολόγιο κρατήσεων του GoRow.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-yellow px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink shadow-[0_14px_30px_-14px_rgba(244,196,0,0.7)] transition-all duration-300 hover:bg-yellow-deep"
            >
              Ημερολόγιο Μαθημάτων
            </a>
            <a href={contact.phoneHref} className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
              ή κάλεσε {contact.phone}
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
