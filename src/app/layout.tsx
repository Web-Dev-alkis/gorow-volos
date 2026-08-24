import type { Metadata } from "next";
import { Sofia_Sans_Extra_Condensed, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { brand } from "@/data/content";
import "./globals.css";

const displayFont = Sofia_Sans_Extra_Condensed({
  variable: "--font-display-raw",
  subsets: ["latin", "greek"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "greek"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gorow.gr"),
  title: {
    default: brand.fullName,
    template: `%s · ${brand.name}`,
  },
  description: brand.metaDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: brand.fullName,
    description: brand.metaDescription,
    url: "https://www.gorow.gr/",
    siteName: brand.fullName,
    locale: "el_GR",
    type: "website",
    images: ["/images/logo.png"],
  },
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="el" className={`${displayFont.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-text">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink transition-transform focus:translate-y-0"
        >
          Μετάβαση στο περιεχόμενο
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
