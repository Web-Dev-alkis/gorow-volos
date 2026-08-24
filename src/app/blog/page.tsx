import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: "Άρθρα και νέα από το GoRow Sport Studio Βόλος.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <PageHero eyebrow="Νέα" title="Blog" crumbs={[{ label: "Αρχική", href: "/" }, { label: "Blog" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-3xl">
          <ul className="flex flex-col gap-6">
            {blogPosts.map((post) => (
              <Reveal key={post.slug} as="li">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-line p-8 transition-colors duration-300 hover:border-yellow-deep"
                >
                  <h2 className="text-balance font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">{post.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-dim">{post.intro}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Διάβασε περισσότερα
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
    </>
  );
}
