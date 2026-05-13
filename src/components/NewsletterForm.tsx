"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  if (submitted) {
    return (
      <p className="text-sm text-stone-300 py-3 tracking-wide">
        Thank you — you&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-0 border border-stone-600">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        aria-label="Email for newsletter"
        required
        className="flex-1 bg-transparent px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 outline-none"
      />
      <button
        type="submit"
        className="px-5 py-3 bg-stone-50 text-stone-900 text-xs tracking-[0.15em] uppercase hover:bg-stone-200 transition-colors whitespace-nowrap"
      >
        Subscribe
      </button>
    </form>
  );
}
