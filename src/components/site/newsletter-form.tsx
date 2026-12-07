"use client";

import { ArrowRight, CircleCheck } from "lucide-react";
import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <output className="flex items-start gap-2.5 text-sm leading-relaxed text-primary-foreground/85">
        <CircleCheck
          className="mt-0.5 size-4 shrink-0 text-gold"
          aria-hidden="true"
        />
        You&apos;re on the list. Look out for our next campus newsletter.
      </output>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubscribed(true);
        setEmail("");
      }}
      className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="h-11 min-w-0 flex-1 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-3.5 text-sm text-primary-foreground outline-none transition-colors placeholder:text-primary-foreground/50 focus-visible:border-gold/60 focus-visible:ring-2 focus-visible:ring-gold/60"
      />
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
      >
        Subscribe
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
