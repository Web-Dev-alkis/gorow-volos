import type { Metadata } from "next";
import Image from "next/image";
import { bookingUrl } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Workout of the day",
  description: "Το workout of the day του GoRow Sport Studio Βόλος.",
  alternates: { canonical: "/workout-of-the-day" },
};

export default function WorkoutOfTheDayPage() {
  return (
    <>
      <PageHero eyebrow="Πληροφορίες" title="Workout of the day" crumbs={[{ label: "Αρχική", href: "/" }, { label: "Workout of the day" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-2xl">
          <Reveal className="overflow-hidden rounded-2xl">
            <Image src="/images/workout-of-day.jpg" alt="" width={500} height={300} className="h-auto w-full object-cover" />
          </Reveal>
          <Reveal delay={100} className="mt-8">
            <p className="text-lg leading-relaxed text-text-dim">
              Το workout of the day ανακοινώνεται καθημερινά στο studio και στο ημερολόγιο μαθημάτων.
            </p>
          </Reveal>
          <Reveal delay={160} className="mt-8">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-yellow px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink shadow-[0_14px_30px_-14px_rgba(244,196,0,0.7)] transition-all duration-300 hover:bg-yellow-deep"
            >
              Ημερολόγιο Μαθημάτων
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
