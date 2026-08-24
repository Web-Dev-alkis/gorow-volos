import Container from "./Container";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import Eyebrow from "./Eyebrow";

export default function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 sm:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow/10 blur-3xl sm:h-96 sm:w-96"
      />
      <Container className="relative">
        <Breadcrumbs items={crumbs} />
        {eyebrow && (
          <Eyebrow inverse className="mt-8">
            {eyebrow}
          </Eyebrow>
        )}
        <h1 className="mt-4 max-w-3xl text-balance font-display text-5xl uppercase leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-inverse-dim">{lead}</p>}
      </Container>
    </section>
  );
}
