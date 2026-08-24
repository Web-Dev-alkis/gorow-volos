import { bookingUrl, contact } from "@/data/content";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

export default function FinalCTA() {
  return (
    <section className="bg-yellow py-20 sm:py-24">
      <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <Reveal>
          <h2 className="max-w-lg text-balance font-display text-4xl uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Κλείσε τη θέση σου στο επόμενο μάθημα
          </h2>
        </Reveal>
        <Reveal delay={100} className="flex flex-col items-start gap-4 sm:items-end">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-ink-soft"
          >
            Book your seat
          </a>
          <a href={contact.phoneHref} className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
            ή κάλεσε {contact.phone}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
