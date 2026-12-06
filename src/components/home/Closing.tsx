import { Suspense } from "react";
import IqMark from "@/components/brand/IqMark";
import ContactForm, { ContactFormBase } from "@/components/contact/ContactForm";
import { requestChecklist } from "@/lib/site";

// The close: the mark draws itself in outline, the approved closing line,
// and the request form. id="demo" keeps every "Request a Demo" link working.

export default function Closing() {
  return (
    <section id="demo" data-nav-theme="light" className="relative scroll-mt-[var(--nav-h)] overflow-x-clip bg-white" aria-labelledby="closing-title">
      <div className="frame pb-[clamp(96px,12vw,168px)] pt-[clamp(72px,9vw,128px)]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="relative lg:col-span-6 lg:pr-10" data-reveal>
            <IqMark mode="outline" draw strokeWidth={1.25} className="h-[160px] w-auto text-navy lg:h-[min(420px,46vh)]" />
            <h2 id="closing-title" className="t-display-xl fade-up mt-10 max-w-[11ch] text-ink lg:mt-14" style={{ "--d": "500ms" } as React.CSSProperties}>
              Have an idea? Let&rsquo;s build what comes next.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:self-end lg:pl-6" data-reveal>
            <ul className="fade-up mb-10 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {requestChecklist.map((c) => (
                <li key={c} className="flex items-baseline gap-3 text-[14.5px] text-graphite">
                  <span aria-hidden className="h-[5px] w-[5px] shrink-0 translate-y-[-2px] rounded-full bg-cobalt" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="fade-up" style={{ "--d": "120ms" } as React.CSSProperties}>
              <Suspense fallback={<ContactFormBase product={null} />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
