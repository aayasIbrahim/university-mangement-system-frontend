import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Crestmont University collects, uses, shares, and protects personal information across our websites and online services.",
};

const sections = [
  {
    title: "Information we collect",
    body: "We collect information you provide directly to us—such as your name, email address, phone number, and academic interests when you request information, subscribe to our newsletter, register for an event, or submit an application. We also automatically collect limited technical information, including browser type, device information, and pages visited, to keep our sites secure and improve your experience.",
  },
  {
    title: "How we use information",
    body: "We use the information we collect to respond to your inquiries, process applications, send requested communications, personalize your experience, and support the university's educational mission. We do not sell personal information.",
  },
  {
    title: "Cookies and similar technologies",
    body: "Our websites use essential cookies to keep you signed in and remember your preferences. We may also use analytics cookies to understand how visitors use our sites. You can control cookies through your browser settings; disabling essential cookies may affect portal functionality.",
  },
  {
    title: "Sharing of information",
    body: "We share information only with service providers who support university operations, with partners when you ask us to, or when required by law. All service providers are bound by confidentiality and data-protection obligations.",
  },
  {
    title: "Data security and retention",
    body: "We maintain administrative, technical, and physical safeguards designed to protect personal information. We retain records for as long as necessary to fulfill the purposes described in this policy or as required by university records policies and applicable law.",
  },
  {
    title: "Your choices and rights",
    body: "You may request access to, correction of, or deletion of your personal information, and you may opt out of marketing communications at any time using the unsubscribe link in our emails. To exercise these rights, contact us using the details below.",
  },
  {
    title: "Contact us",
    body: "Questions about this policy may be directed to the Office of Privacy and Records at privacy@crestmont.edu, or by mail at Crestmont University, 1200 Cedar Avenue, Crestmont, CA 90210.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        breadcrumb="Privacy Policy"
        title="Privacy Policy"
        description="How Crestmont University collects, uses, and protects personal information across our websites and online services."
      />

      <section className="py-16 lg:py-24">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-border/70 bg-muted/40 p-5 text-sm text-muted-foreground">
            Have a privacy question?{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Contact us
            </Link>{" "}
            or email{" "}
            <a
              href="mailto:privacy@crestmont.edu"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              privacy@crestmont.edu
            </a>
            .
          </div>
        </Container>
      </section>
    </>
  );
}
