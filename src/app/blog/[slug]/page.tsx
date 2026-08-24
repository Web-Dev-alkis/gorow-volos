import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.intro,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={post.title}
        crumbs={[{ label: "Αρχική", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      <article className="bg-paper py-20 sm:py-28">
        <Container className="max-w-2xl">
          <Reveal>
            <p className="text-xl font-medium leading-relaxed text-ink">{post.intro}</p>
          </Reveal>
          <div className="mt-8 flex flex-col gap-8">
            {post.sections.map((section, i) => (
              <Reveal key={i} delay={Math.min(i * 60, 360)}>
                {section.heading && (
                  <h2 className="font-display text-xl uppercase tracking-tight text-ink sm:text-2xl">{section.heading}</h2>
                )}
                <p className={section.heading ? "mt-3 text-base leading-relaxed text-text-dim" : "text-base leading-relaxed text-text-dim"}>
                  {section.body}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200} className="mt-10">
            <p className="text-lg font-medium leading-relaxed text-ink">{post.outro}</p>
          </Reveal>

          <Reveal delay={260} className="mt-14 rounded-2xl border border-line bg-paper-soft p-8">
            <p className="font-display text-lg uppercase tracking-tight text-ink">{post.author.name}</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-text-dim">
              {post.author.bio.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </article>
    </>
  );
}
