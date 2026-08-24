import Image from "next/image";
import { homeServiceIcons } from "@/data/content";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

export default function IconStrip() {
  return (
    <section className="border-b border-line bg-paper-soft py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-y-10 sm:grid-cols-4 lg:grid-cols-7 lg:gap-6">
          {homeServiceIcons.map((item, i) => (
            <Reveal key={item.title} delay={i * 60} as="li" className="flex flex-col items-center gap-3 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line-strong bg-paper">
                <Image src={item.icon} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-text-dim">{item.title}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
