"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import FeedbackSurvey from "@/components/FeedbackSurvey";
import { buildConsultationMailto } from "@/lib/mailTemplates";
import { contact, routes } from "@/lib/site";

// The consultation request. Same fields, validation, ?product= prefill and
// mailto handoff as the original DemoSection: the visitor's own mail app
// sends it, pre-filled from buildConsultationMailto. No backend round-trip.

/** Reads ?product= (so it must sit inside <Suspense>). */
export default function ContactForm({ showEmailLink = true }: { showEmailLink?: boolean }) {
  const product = useSearchParams().get("product");
  return <ContactFormBase key={product ?? ""} product={product} showEmailLink={showEmailLink} />;
}

/** The form itself; also the Suspense fallback (no prefill), so the server
 *  HTML always contains a complete form. */
export function ContactFormBase({ product, showEmailLink = true }: { product: string | null; showEmailLink?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(() => ({
    name: "",
    company: "",
    email: "",
    message: product ? `Interested in a demo of ${product}.` : "",
  }));

  // Navigating the current window (not window.open, which can be silently
  // blocked for a non-http scheme) reliably hands off to the mail app.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildConsultationMailto({ ...form, product });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border-t border-ink pt-8" role="status">
        <p className="t-eyebrow text-cobalt">Almost there</p>
        <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.6] text-ink">
          Your email app should now be open with the request pre-filled. Just hit send and we&apos;ll reach out within one business day.
        </p>
        <FeedbackSurvey context={product || "general"} email={form.email} />
      </div>
    );
  }

  const field = (key: "name" | "company" | "email", label: string, type: string, auto: string, placeholder: string) => (
    <label className="field block">
      <span className="t-eyebrow text-mute">{label}</span>
      <input
        required
        type={type}
        name={key}
        autoComplete={auto}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="field-input"
      />
    </label>
  );

  return (
    <div>
      <form onSubmit={handleSubmit} className="border-t border-ink">
        <div className="grid sm:grid-cols-2 sm:gap-x-8">
          {field("name", "Full name", "text", "name", "Alex Morgan")}
          {field("company", "Company", "text", "organization", "Acme Corp")}
        </div>
        {field("email", "Work email", "email", "email", "alex@acme.io")}
        <label className="field block">
          <span className="t-eyebrow text-mute">
            Message <span className="normal-case tracking-normal">(optional)</span>
          </span>
          <textarea
            name="message"
            rows={3}
            placeholder="What are you working on? A product, a website, or your support line."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="field-input resize-none"
          />
        </label>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" className="btn group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-[#2950d6]">
            Send request
            <span aria-hidden className="btn-arrow inline-block">→</span>
          </button>
          {showEmailLink && (
            <p className="text-[14px] text-mute">
              Prefer email?{" "}
              <a href={`mailto:${contact.email}`} className="u-link text-ink">
                {contact.email}
              </a>
            </p>
          )}
        </div>
        <p className="mt-4 text-[13px] text-mute">
          Opens your email app with the request filled in. No credit card required.{" "}
          <Link href={routes.privacy} className="u-link text-graphite">
            Privacy policy
          </Link>
        </p>
      </form>
    </div>
  );
}
