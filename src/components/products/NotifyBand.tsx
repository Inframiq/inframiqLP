import Section from "@/components/ui/Section";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";
import { buildNotifyMailto } from "@/lib/mailTemplates";

// "Get notified" for a product in development: a mailto handoff, like the
// contact form. No backend, nothing stored.

export default function NotifyBand({ product }: { product: "Mail Shield" | "Simulyn" }) {
  return (
    <Section id="notify" tone="paper-2" className="scroll-mt-[var(--nav-h)]" aria-labelledby="notify-title">
      <div className="frame flex flex-col gap-8 py-[clamp(80px,9vw,136px)] lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="notify-title" className="t-display-lg max-w-[18ch] text-ink">
            {product} is in development.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-graphite">
            Leave your email with us and we&rsquo;ll tell you when it&rsquo;s ready.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <a href={buildNotifyMailto(product)} className={buttonClass("primary", "self-start lg:self-auto")}>
            Get notified
            <ButtonArrow />
          </a>
          <p className="t-eyebrow text-mute">Opens your email app. Nothing is stored on our side.</p>
        </div>
      </div>
    </Section>
  );
}
