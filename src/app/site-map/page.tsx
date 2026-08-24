import type { Metadata } from "next";
import Link from "next/link";
import { siteMapSections } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Site Map",
  alternates: { canonical: "/site-map" },
};

export default function SiteMapPage() {
  return (
    <>
      <PageHero eyebrow="Χρήσιμα" title="Site Map" crumbs={[{ label: "Αρχική", href: "/" }, { label: "Site Map" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {siteMapSections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 80}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-deep">{section.heading}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-text-dim transition-colors duration-300 hover:text-ink"
                        {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
