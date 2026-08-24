import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import IconStrip from "@/components/sections/IconStrip";
import ValueProps from "@/components/sections/ValueProps";
import ServicesGrid from "@/components/sections/ServicesGrid";
import NewsTeaser from "@/components/sections/NewsTeaser";
import FinalCTA from "@/components/sections/FinalCTA";
import { brand } from "@/data/content";

export const metadata: Metadata = {
  title: brand.fullName,
  description: brand.metaDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <IconStrip />
      <ValueProps />
      <ServicesGrid />
      <NewsTeaser />
      <FinalCTA />
    </>
  );
}
