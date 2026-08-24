import Image from "next/image";
import Link from "next/link";
import { blogPosts, bookingUrl } from "@/data/content";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

export default function NewsTeaser() {
  const post = blogPosts[0];

  return (
    <section className="bg-paper-soft py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal className="order-2 overflow-hidden rounded-2xl lg:order-1">
          <Image
            src="/images/workout-of-day.jpg"
            alt="Workout of the day στο GoRow"
            width={500}
            height={300}
            className="h-full w-full object-cover"
          />
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeader eyebrow="Workout of the day" title="Δες το πρόγραμμα της ημέρας" />
          <Reveal delay={120} className="mt-8">
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-yellow-deep"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-yellow-deep">Τελευταία νέα</span>
              <h3 className="mt-3 text-balance font-display text-xl uppercase tracking-tight text-ink sm:text-2xl">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-dim">{post.intro}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                Διάβασε περισσότερα
                <svg aria-hidden width="12" height="12" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </Reveal>
          <Reveal delay={200} className="mt-6">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-yellow-deep"
            >
              Δες το πλήρες ημερολόγιο μαθημάτων →
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
