import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "./container";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

const columns = [
  {
    title: "Academics",
    links: [
      { label: "Undergraduate", href: "/academics" },
      { label: "Graduate", href: "/academics" },
      { label: "Online Programs", href: "/academics" },
      { label: "Schools & Colleges", href: "/academics#schools" },
      { label: "Academic Calendar", href: "/academics#calendar" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "How to Apply", href: "/admissions" },
      { label: "Tuition & Aid", href: "/admissions#tuition-aid" },
      { label: "Visit Campus", href: "/contact#visit" },
      { label: "International Students", href: "/admissions#international" },
      { label: "Admitted Students", href: "/admissions" },
    ],
  },
  {
    title: "Campus",
    links: [
      { label: "About Crestmont", href: "/about" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Campus Life", href: "/campus-life" },
      { label: "News & Events", href: "/news" },
      { label: "Athletics", href: "/campus-life#athletics" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Student Portal", href: "/student" },
      { label: "Admin Portal", href: "/login" },
      { label: "Library", href: "/academics" },
      { label: "IT Support", href: "/contact" },
      { label: "Career Services", href: "/academics" },
      { label: "Accessibility", href: "/contact" },
    ],
  },
] as const;

const socials = [
  {
    label: "Instagram",
    href: "#contact",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.31.975.975 1.247 2.242 1.309 3.607.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.365-.334 2.632-1.309 3.607-.975.976-2.242 1.248-3.608 1.31-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.365-.062-2.632-.334-3.607-1.31-.976-.975-1.248-2.242-1.31-3.607C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.365.334-2.632 1.31-3.607.975-.976 2.242-1.248 3.607-1.31C8.416 2.175 8.796 2.163 12 2.163Zm0 1.802c-3.148 0-3.522.012-4.763.069-1.148.052-1.77.244-2.185.405-.55.213-.942.468-1.354.88-.412.412-.667.804-.88 1.354-.161.415-.353 1.037-.405 2.185-.057 1.241-.069 1.615-.069 4.762s.012 3.521.069 4.763c.052 1.148.244 1.77.405 2.185.213.55.468.942.88 1.354.412.412.804.667 1.354.88.415.161 1.037.353 2.185.405 1.241.057 1.615.069 4.763.069s3.521-.012 4.762-.069c1.148-.052 1.77-.244 2.185-.405.55-.213.942-.468 1.354-.88.412-.412.667-.804.88-1.354.161-.415.353-1.037.405-2.185.057-1.242.069-1.615.069-4.763s-.012-3.521-.069-4.762c-.052-1.148-.244-1.77-.405-2.185a3.63 3.63 0 0 0-.88-1.354 3.63 3.63 0 0 0-1.354-.88c-.415-.161-1.037-.353-2.185-.405-1.241-.057-1.615-.069-4.762-.069Zm0 3.064a5.135 5.135 0 1 1 0 10.27 5.135 5.135 0 0 1 0-10.27Zm0 8.468a3.333 3.333 0 1 0 0-6.666 3.333 3.333 0 0 0 0 6.666Zm6.538-8.671a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z",
  },
  {
    label: "X",
    href: "#contact",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
  },
  {
    label: "LinkedIn",
    href: "#contact",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  },
  {
    label: "YouTube",
    href: "#contact",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z",
  },
] as const;

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-primary-foreground/10 bg-primary text-primary-foreground"
    >
      <Container className="py-14 lg:py-20">
        <div className="grid gap-8 border-b border-primary-foreground/10 pb-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Stay connected
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              The latest from Crestmont, in your inbox.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/70">
              Monthly stories about research, student life, and admissions
              deadlines. No spam, unsubscribe anytime.
            </p>
          </div>
          <div className="w-full lg:justify-self-end">
            <NewsletterForm />
          </div>
        </div>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          <div className="sm:col-span-2">
            <Logo tone="inverse" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              A community of curious thinkers and bold doers, learning with
              purpose since 1892.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  1200 Cedar Avenue
                  <br />
                  Crestmont, CA 90210
                </span>
              </li>
              <li>
                <a
                  href="tel:+15550123456"
                  className="flex gap-3 transition-colors hover:text-primary-foreground"
                >
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  +1 (555) 012-3456
                </a>
              </li>
              <li>
                <a
                  href="mailto:admissions@crestmont.edu"
                  className="flex gap-3 transition-colors hover:text-primary-foreground"
                >
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  admissions@crestmont.edu
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="grid size-9 place-items-center rounded-lg bg-primary-foreground/10 text-primary-foreground/80 transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
                >
                  <span className="sr-only">
                    Crestmont University on {social.label}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="size-4"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-4xl text-xs leading-relaxed text-primary-foreground/45">
          Crestmont University is committed to equal opportunity in education
          and employment. We do not discriminate on the basis of race, color,
          religion, sex, national origin, age, disability, or veteran status.
        </p>
      </Container>

      <div className="border-t border-primary-foreground/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-primary-foreground/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Crestmont University. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="transition-colors hover:text-primary-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-primary-foreground"
            >
              Terms of Use
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-primary-foreground"
            >
              Accessibility
            </Link>
            <Link
              href="/sitemap"
              className="transition-colors hover:text-primary-foreground"
            >
              Sitemap
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
