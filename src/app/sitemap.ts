import type { MetadataRoute } from "next";
import { services, blogPosts } from "@/data/content";

const staticRoutes = [
  "",
  "/paroxes",
  "/programma",
  "/faq",
  "/blog",
  "/epikoinonia",
  "/oroi-xrisis",
  "/tropoi-pliromis",
  "/tropoi-apostolis",
  "/politiki-aporritou-kai-cookies",
  "/eggrafi",
  "/workout-of-the-day",
  "/site-map",
  "/ergalia-gdpr",
  "/axesouar",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.gorow.gr";
  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  services.forEach((s) => entries.push({ url: `${base}/paroxes/${s.slug}`, lastModified: new Date() }));
  blogPosts.forEach((p) => entries.push({ url: `${base}/blog/${p.slug}`, lastModified: new Date() }));

  return entries;
}
