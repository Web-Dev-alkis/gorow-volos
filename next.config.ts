import type { NextConfig } from "next";

// 301 redirects preserving SEO equity from the previous CMS's URL structure
// (audited from https://www.gorow.gr/ on 2026-08-23) to the new clean routes.
const legacyRedirects = [
  { source: "/paroxes-w-11011.html", destination: "/paroxes" },
  { source: "/engine-room-virtual-w-47638.html", destination: "/paroxes/engine-room-virtual" },
  { source: "/wod-w-52510.html", destination: "/paroxes/wod" },
  { source: "/functional-w-38338.html", destination: "/paroxes/functional" },
  { source: "/trx-w-39384.html", destination: "/paroxes/trx" },
  { source: "/lets-bands-glute-and-core-bootcamp-w-10857.html", destination: "/paroxes/lets-bands-glute-and-core-bootcamp" },
  { source: "/boxing-w-47863.html", destination: "/paroxes/boxing" },
  { source: "/weightlifting--w-80683.html", destination: "/paroxes/weightlifting" },
  { source: "/pilates-w-7443.html", destination: "/paroxes/pilates" },
  { source: "/yoga-soon-w-9151.html", destination: "/paroxes/yoga-soon" },
  { source: "/programma-w-80926.html", destination: "/programma" },
  { source: "/faq-w-90383.html", destination: "/faq" },
  { source: "/blog-w-10158.html", destination: "/blog" },
  {
    source: "/indoor-rowing-6-logoi-gia-na-xekinisis-kopilasia-klistou-xorou-n-15.html",
    destination: "/blog/indoor-rowing-6-logoi-gia-na-xekinisis-kopilasia-klistou-xorou",
  },
  { source: "/epikoinonia-w-3.html", destination: "/epikoinonia" },
  { source: "/oroi-xrisis-w-54965.html", destination: "/oroi-xrisis" },
  { source: "/tropoi-pliromis-w-74829.html", destination: "/tropoi-pliromis" },
  { source: "/tropoi-apostolis-w-73698.html", destination: "/tropoi-apostolis" },
  { source: "/politiki-aporritou-kai-cookies-w-15875.html", destination: "/politiki-aporritou-kai-cookies" },
  { source: "/eggrafi-w-27751.html", destination: "/eggrafi" },
  { source: "/workout-of-the-day-w-43174.html", destination: "/workout-of-the-day" },
  { source: "/site-map-w-2.html", destination: "/site-map" },
  { source: "/imerologio-mathimaton-w-71696.html", destination: "https://booking.gorow.gr/index.php" },
  { source: "/ergalia-gdpr-w-36292.html", destination: "/ergalia-gdpr" },
  { source: "/axesouar-c-2.html", destination: "/axesouar" },
  // /eggrafi-athliti-w-73706.html and /eggrafi-omadas-w-49498.html are not
  // redirected: they remain live registration-form pages on the existing
  // legacy backend (see accountLink note in src/data/content.ts) rather
  // than being rebuilt here, so their URLs are left unchanged.
];

const nextConfig: NextConfig = {
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
