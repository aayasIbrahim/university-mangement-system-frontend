import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms and conditions that govern your use of Crestmont University's websites, online portals, and digital services.",
};

const sections = [
  {
    title: "Acceptance of these terms",
    body: "By accessing or using Crestmont University websites, online portals, and digital services, you agree to these Terms of Use and our Privacy Policy. If you do not agree, please do not use our services.",
  },
  {
    title: "Use of our services",
    body: "Our services are provided for educational, informational, and administrative purposes. You agree to use them lawfully and respectfully, and not to interfere with their operation or security.",
  },
  {
    title: "Accounts and portal access",
    body: "Some services require an account. You are responsible for maintaining the confidentiality of your credentials and for all activity that occurs under your account. Notify IT support immediately if you believe your account has been compromised.",
  },
  {
    title: "Acceptable use",
    body: "You may not upload malicious code, attempt to gain unauthorized access, harass other users, submit false information, or use our services to violate any applicable law or university policy. We may suspend access for violations.",
  },
  {
    title: "Intellectual property",
    body: "All content on our websites—including text, graphics, logos, photographs, and course materials—is owned by Crestmont University or its licensors and is protected by applicable intellectual property laws. You may not reproduce or distribute content without permission, except for personal, non-commercial use.",
  },
  {
    title: "Third-party links",
    body: "Our services may link to third-party websites. We do not control and are not responsible for the content, policies, or practices of those sites.",
  },
  {
    title: "Disclaimers and limitation of liability",
    body: "Our services are provided on an “as is” and “as available” basis. To the fullest extent permitted by law, Crestmont University disclaims warranties of any kind and is not liable for indirect, incidental, or consequential damages arising from your use of our services.",
  },
  {
    title: "Changes to these terms",
    body: "We may update these terms from time to time. Changes take effect when posted on this page, and your continued use of our services constitutes acceptance of the updated terms.",
  },
  {
    title: "Contact us",
    body: "Questions about these terms may be directed to legal@crestmont.edu or Crestmont University, 1200 Cedar Avenue, Crestmont, CA 90210.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        breadcrumb="Terms of Use"
        title="Terms of Use"
        description="The terms and conditions that govern your use of Crestmont University's websites, online portals, and digital services."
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
            Need help with these terms?{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Contact us
            </Link>{" "}
            or see our{" "}
            <Link
              href="/privacy"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </div>
        </Container>
      </section>
    </>
  );
}
