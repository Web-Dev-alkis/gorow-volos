import type { Metadata } from "next";
import { privacyCookiesPolicy as p } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: p.title,
  alternates: { canonical: "/politiki-aporritou-kai-cookies" },
};

export default function PrivacyCookiesPage() {
  return (
    <>
      <PageHero eyebrow="Νομικά" title={p.title} crumbs={[{ label: "Αρχική", href: "/" }, { label: p.title }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-2xl">
          <Reveal>
            <h2 className="font-display text-lg uppercase tracking-tight text-ink">{p.noticeHeading}</h2>
            <p className="mt-4 text-base leading-relaxed text-text-dim">{p.intro}</p>
          </Reveal>

          <div className="mt-10 flex flex-col gap-10">
            {p.sections.map((section) => (
              <Reveal key={section.heading}>
                <h3 className="font-display text-base uppercase tracking-tight text-ink">{section.heading}</h3>
                {"subsections" in section && section.subsections && (
                  <div className="mt-4 flex flex-col gap-4">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading}>
                        <p className="text-sm font-semibold text-ink">{sub.heading}</p>
                        <p className="mt-1 text-base leading-relaxed text-text-dim">{sub.body}</p>
                      </div>
                    ))}
                  </div>
                )}
                {"body" in section && section.body && (
                  <p className="mt-3 text-base leading-relaxed text-text-dim">{section.body}</p>
                )}
                {"contact" in section && section.contact && (
                  <p className="mt-3 text-base leading-relaxed text-text-dim">
                    Email: {section.contact.email}
                    <br />
                    Τηλεφωνικά: {section.contact.phone}
                  </p>
                )}
                {"list" in section && section.list && (
                  <ul className="mt-3 flex flex-col gap-3">
                    {section.list.map((item, i) => (
                      <li key={i} className="flex gap-3 text-base leading-relaxed text-text-dim">
                        <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-deep" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {"footer" in section && section.footer && (
                  <p className="mt-3 text-base leading-relaxed text-text-dim">{section.footer}</p>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-2xl border border-line bg-paper-soft p-8">
            <h3 className="font-display text-base uppercase tracking-tight text-ink">{p.controller.heading}</h3>
            <p className="mt-3 text-base font-semibold text-ink">{p.controller.name}</p>
            <p className="text-sm text-text-dim">{p.controller.email}</p>
            <p className="text-sm text-text-dim">{p.controller.address}</p>
            <p className="text-sm text-text-dim">{p.controller.phone}</p>
          </Reveal>

          <Reveal className="mt-14">
            <h2 className="font-display text-lg uppercase tracking-tight text-ink">{p.cookiesHeading}</h2>
            <p className="mt-4 text-base leading-relaxed text-text-dim">{p.cookiesIntro}</p>
          </Reveal>

          <Reveal className="mt-4">
            <p className="text-base leading-relaxed text-text-dim">{p.cookiesCategoriesIntro}</p>
          </Reveal>

          <div className="mt-8 flex flex-col gap-6">
            {p.cookieCategories.map((c) => (
              <Reveal key={c.title}>
                <p className="text-sm font-semibold text-ink">{c.title}</p>
                <p className="mt-1 text-base leading-relaxed text-text-dim">{c.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <p className="text-base leading-relaxed text-text-dim">{p.cookiesOutro}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
