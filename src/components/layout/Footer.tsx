import Link from "next/link";
import Image from "next/image";
import {
  brand,
  contact,
  social,
  infoLinks,
  usefulLinks,
  contactPage,
  blogPosts,
  espaBadge,
  bookingUrl,
} from "@/data/content";
import Container from "../ui/Container";

const socialIcons: { key: keyof typeof social; label: string; path: string }[] = [
  {
    key: "facebook",
    label: "Facebook",
    path: "M13.5 9H15.5L16 6H13.5V4.5C13.5 3.77 13.5 3 15 3H16V0.5C15.75 0.47 14.83 0.4 13.86 0.4C11.83 0.4 10.5 1.62 10.5 4.05V6H8.5V9H10.5V16H13.5V9Z",
  },
  {
    key: "twitter",
    label: "Twitter",
    path: "M16 3.05C15.45 3.3 14.86 3.47 14.24 3.55C14.88 3.16 15.36 2.55 15.59 1.82C14.99 2.19 14.33 2.45 13.63 2.6C13.06 1.98 12.25 1.6 11.36 1.6C9.63 1.6 8.24 3.02 8.24 4.75C8.24 5 8.27 5.24 8.32 5.46C5.72 5.33 3.42 4.08 1.86 2.17C1.59 2.64 1.43 3.16 1.43 3.73C1.43 4.79 1.97 5.72 2.79 6.27C2.28 6.25 1.8 6.11 1.38 5.88V5.92C1.38 7.44 2.46 8.7 3.88 8.99C3.62 9.06 3.34 9.1 3.06 9.1C2.86 9.1 2.67 9.08 2.48 9.04C2.87 10.28 4.02 11.18 5.39 11.2C4.32 12.04 2.97 12.54 1.5 12.54C1.25 12.54 1 12.53 0.75 12.5C2.13 13.38 3.78 13.9 5.54 13.9C11.35 13.9 14.53 9.08 14.53 4.9C14.53 4.76 14.53 4.62 14.52 4.49C15.13 4.05 15.66 3.5 16 3.05Z",
  },
  {
    key: "pinterest",
    label: "Pinterest",
    path: "M8 0.5C3.86 0.5 0.5 3.86 0.5 8C0.5 11.14 2.42 13.83 5.15 14.96C5.09 14.43 5.03 13.58 5.17 12.98C5.29 12.44 6 9.5 6 9.5C6 9.5 5.79 9.07 5.79 8.44C5.79 7.44 6.37 6.7 7.09 6.7C7.71 6.7 8 7.16 8 7.72C8 8.34 7.6 9.27 7.4 10.13C7.23 10.85 7.76 11.44 8.47 11.44C9.75 11.44 10.74 10.09 10.74 8.14C10.74 6.41 9.5 5.2 7.73 5.2C5.69 5.2 4.49 6.73 4.49 8.31C4.49 8.93 4.73 9.6 5.03 9.96C5.09 10.03 5.1 10.1 5.08 10.18C5.02 10.43 4.88 10.98 4.85 11.1C4.81 11.26 4.72 11.3 4.55 11.22C3.45 10.71 2.77 9.1 2.77 7.81C2.77 5.14 4.71 2.69 8.36 2.69C11.29 2.69 13.56 4.77 13.56 7.6C13.56 10.55 11.71 12.92 9.14 12.92C8.27 12.92 7.45 12.46 7.17 11.92C7.17 11.92 6.74 13.56 6.64 13.94C6.45 14.65 5.95 15.53 5.62 16.07C6.38 16.31 7.18 16.44 8.02 16.44C12.15 16.44 15.52 13.08 15.52 8.94C15.5 3.86 12.14 0.5 8 0.5Z",
  },
  {
    key: "instagram",
    label: "Instagram",
    path: "M8 1.44C10.14 1.44 10.39 1.45 11.24 1.49C12.03 1.52 12.46 1.66 12.75 1.77C13.13 1.92 13.41 2.1 13.7 2.39C13.99 2.68 14.17 2.95 14.31 3.34C14.42 3.63 14.56 4.06 14.6 4.85C14.63 5.7 14.64 5.95 14.64 8.09C14.64 10.23 14.63 10.48 14.6 11.33C14.56 12.12 14.42 12.55 14.31 12.84C14.17 13.22 13.99 13.5 13.7 13.79C13.41 14.08 13.13 14.26 12.75 14.4C12.46 14.51 12.03 14.65 11.24 14.68C10.39 14.72 10.14 14.73 8 14.73C5.86 14.73 5.61 14.72 4.76 14.68C3.97 14.65 3.54 14.51 3.25 14.4C2.87 14.26 2.59 14.08 2.3 13.79C2.01 13.5 1.83 13.22 1.69 12.84C1.58 12.55 1.44 12.12 1.4 11.33C1.36 10.48 1.36 10.23 1.36 8.09C1.36 5.95 1.36 5.7 1.4 4.85C1.44 4.06 1.58 3.63 1.69 3.34C1.83 2.95 2.01 2.68 2.3 2.39C2.59 2.1 2.87 1.92 3.25 1.77C3.54 1.66 3.97 1.52 4.76 1.49C5.61 1.45 5.86 1.44 8 1.44ZM8 0C5.83 0 5.56 0.01 4.7 0.05C3.84 0.09 3.26 0.22 2.75 0.42C2.22 0.63 1.77 0.9 1.33 1.34C0.9 1.78 0.63 2.22 0.42 2.75C0.22 3.26 0.09 3.84 0.05 4.71C0.01 5.57 0 5.83 0 8C0 10.17 0.01 10.43 0.05 11.29C0.09 12.16 0.22 12.74 0.42 13.25C0.63 13.78 0.9 14.22 1.33 14.66C1.77 15.1 2.22 15.37 2.75 15.58C3.26 15.78 3.84 15.91 4.7 15.95C5.56 15.99 5.83 16 8 16C10.17 16 10.43 15.99 11.29 15.95C12.16 15.91 12.74 15.78 13.25 15.58C13.78 15.37 14.22 15.1 14.66 14.66C15.1 14.22 15.37 13.78 15.58 13.25C15.78 12.74 15.91 12.16 15.95 11.29C15.99 10.43 16 10.17 16 8C16 5.83 15.99 5.57 15.95 4.71C15.91 3.84 15.78 3.26 15.58 2.75C15.37 2.22 15.1 1.78 14.66 1.34C14.22 0.9 13.78 0.63 13.25 0.42C12.74 0.22 12.16 0.09 11.29 0.05C10.43 0.01 10.17 0 8 0Z",
  },
];

export default function Footer() {
  const featuredPost = blogPosts[0];

  return (
    <footer className="bg-ink text-white">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/images/logo.png" alt="GoRow" width={40} height={40} className="h-10 w-auto" />
            <span className="font-display text-lg uppercase tracking-widest text-white">
              Go<span className="text-yellow">Row</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-inverse-dim">{brand.metaDescription}</p>
          <ul className="mt-6 flex items-center gap-4">
            {socialIcons.map((s) => (
              <li key={s.key}>
                <a
                  href={social[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line-inverse text-white transition-colors duration-300 hover:border-yellow hover:text-yellow"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Πληροφορίες">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow">Πληροφορίες</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {infoLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm text-text-inverse-dim transition-colors duration-300 hover:text-white"
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Χρήσιμα">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow">Χρήσιμα</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {usefulLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-sm text-text-inverse-dim transition-colors duration-300 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-yellow">Τελευταία Νέα</h3>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link href={`/blog/${featuredPost.slug}`} className="text-sm text-text-inverse-dim transition-colors duration-300 hover:text-white">
                {featuredPost.title}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow">Επικοινωνία</h3>
          <address className="mt-5 flex flex-col gap-2 text-sm not-italic text-text-inverse-dim">
            <span>{contact.addressLine1}</span>
            <span>{contact.addressLine2}</span>
            <a href={contact.phoneHref} className="transition-colors duration-300 hover:text-white">
              {contact.phoneCompact}
            </a>
            <a href={contact.emailHref} className="transition-colors duration-300 hover:text-white">
              {contact.email}
            </a>
          </address>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center rounded-full bg-yellow px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-yellow-deep"
          >
            Book your seat
          </a>
        </div>
      </Container>

      <div className="border-t border-line-inverse">
        <Container className="flex flex-col-reverse items-center gap-6 py-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-text-inverse-dim">{brand.copyright}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <li>
              <Link href="/site-map" className="text-xs text-text-inverse-dim transition-colors duration-300 hover:text-white">
                Site Map
              </Link>
            </li>
            <li>
              <Link href="/eggrafi" className="text-xs text-text-inverse-dim transition-colors duration-300 hover:text-white">
                Εγγραφή
              </Link>
            </li>
            <li>
              <Link href="/oroi-xrisis" className="text-xs text-text-inverse-dim transition-colors duration-300 hover:text-white">
                Όροι Χρήσης
              </Link>
            </li>
            <li>
              <Link href="/tropoi-pliromis" className="text-xs text-text-inverse-dim transition-colors duration-300 hover:text-white">
                Τρόποι Πληρωμής
              </Link>
            </li>
            <li>
              <Link href="/tropoi-apostolis" className="text-xs text-text-inverse-dim transition-colors duration-300 hover:text-white">
                Τρόποι Αποστολής
              </Link>
            </li>
            <li>
              <Link href="/politiki-aporritou-kai-cookies" className="text-xs text-text-inverse-dim transition-colors duration-300 hover:text-white">
                Πολιτική Απορρήτου και Cookies
              </Link>
            </li>
          </ul>
          <Image src={espaBadge.image} alt={espaBadge.alt} width={220} height={44} className="h-8 w-auto bg-white/95 px-2 py-1 rounded" />
        </Container>
      </div>
    </footer>
  );
}
