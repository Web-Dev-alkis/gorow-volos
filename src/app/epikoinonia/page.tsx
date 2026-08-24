import type { Metadata } from "next";
import { contact } from "@/data/content";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Επικοινωνία",
  description: `Επικοινώνησε με το GoRow Sport Studio Βόλος. ${contact.addressShort} · ${contact.phone} · ${contact.email}`,
  alternates: { canonical: "/epikoinonia" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="GoRow Sport Studio" title="Επικοινωνία" crumbs={[{ label: "Αρχική", href: "/" }, { label: "Επικοινωνία" }]} />
      <section className="bg-paper py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-xl uppercase tracking-tight text-ink">Στοιχεία επικοινωνίας</h2>
            <address className="mt-6 flex flex-col gap-4 not-italic">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-text-dim">Διεύθυνση</p>
                <p className="mt-1 text-lg text-ink">{contact.addressLine1}</p>
                <p className="text-lg text-ink">{contact.addressLine2}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-text-dim">Τηλέφωνο</p>
                <a href={contact.phoneHref} className="mt-1 block text-lg text-ink transition-colors hover:text-yellow-deep">
                  {contact.phone}
                </a>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-text-dim">Email</p>
                <a href={contact.emailHref} className="mt-1 block text-lg text-ink transition-colors hover:text-yellow-deep">
                  {contact.email}
                </a>
              </div>
            </address>

            <div className="mt-10 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Χάρτης GoRow Sport Studio"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  "Χατζηαργύρη 70, Βόλος 38221"
                )}&output=embed`}
                className="h-72 w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="rounded-2xl border border-line p-8">
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
