import type { ReactNode } from "react";
import type { OpsService } from "@/lib/services";

// Structural mockups of the four operations services: how the work is
// routed (queues, threads, escalation paths), never how much of it there is.
// No figures, times, counts or IDs; every card is labelled ILLUSTRATIVE.

const TITLE: Record<OpsService["key"], string> = {
  voice: "Voice desk",
  chat: "Chat desk",
  tech: "Technical desk",
  team: "Your team",
};

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-[14px] bg-white/[0.04] ring-1 ring-white/10">
      <div className="flex h-10 items-center justify-between border-b border-white/10 px-4">
        <span className="text-[13px] font-medium text-white/85">{title}</span>
        <span className="font-mono text-[10px] tracking-[0.12em] text-white/55">ILLUSTRATIVE</span>
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </figure>
  );
}

/** Nodes joined by a hairline: a routing / escalation path. */
function Path({ steps, active = 0 }: { steps: string[]; active?: number }) {
  return (
    <ol className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center sm:flex-1">
          <span
            className={`flex min-h-11 w-full items-center gap-2.5 rounded-[10px] px-3.5 py-2.5 text-[13.5px] ring-1 sm:w-auto ${
              i === active ? "bg-white/[0.08] text-white ring-white/25" : "text-white/70 ring-white/10"
            }`}
          >
            <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === active ? "bg-cobalt" : "bg-white/35"}`} />
            {s}
          </span>
          {i < steps.length - 1 && <span aria-hidden className="mx-2 hidden h-px min-w-5 flex-1 bg-white/20 sm:block" />}
        </li>
      ))}
    </ol>
  );
}

const Note = ({ children }: { children: ReactNode }) => (
  <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">{children}</p>
);

export default function OpsMock({ kind }: { kind: OpsService["key"] }) {
  if (kind === "voice") {
    return (
      <Card title={TITLE.voice}>
        <Path steps={["Inbound call", "Your dedicated agent", "Escalation & handoff"]} active={1} />
        <div className="mt-6 flex items-center justify-between rounded-[10px] px-3.5 py-3 ring-1 ring-white/10">
          <span className="text-[13.5px] text-white/70">Outbound follow-up</span>
          <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/55">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full ring-1 ring-white/45" />
            Queued
          </span>
        </div>
        <Note>Inbound &amp; outbound · in your brand&rsquo;s voice</Note>
      </Card>
    );
  }
  if (kind === "chat") {
    return (
      <Card title={TITLE.chat}>
        <div className="space-y-3">
          <p className="max-w-[80%] rounded-[12px] rounded-bl-[4px] bg-white/[0.07] px-4 py-3 text-[14px] leading-[1.5] text-white/80">
            Hi, my order hasn&rsquo;t shipped yet.
          </p>
          <p className="ml-auto max-w-[80%] rounded-[12px] rounded-br-[4px] bg-navy px-4 py-3 text-[14px] leading-[1.5] text-white ring-1 ring-white/15">
            Found it. It ships today, and you&rsquo;ll get tracking by email.
          </p>
        </div>
        <Note>Website &amp; in-app chat · Human agent, not a bot</Note>
      </Card>
    );
  }
  if (kind === "tech") {
    const tickets: [string, string, boolean][] = [
      ["Login fails after reset", "Resolved", false],
      ["Payment declined at checkout", "In progress", true],
      ["App crashes on upload", "Escalated to tier 2", false],
    ];
    return (
      <Card title={TITLE.tech}>
        <ul className="border-t border-white/10">
          {tickets.map(([issue, state, live]) => (
            <li key={issue} className="flex flex-col gap-1 border-b border-white/10 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-[14px] text-white/80">{issue}</span>
              <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/55">
                <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${live ? "bg-cobalt" : "bg-white/35"}`} />
                {state}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Path steps={["Tier 1", "Tier 2"]} />
        </div>
      </Card>
    );
  }
  return (
    <Card title={TITLE.team}>
      <div className="flex items-center gap-4">
        <div aria-hidden className="flex -space-x-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-10 w-10 rounded-full bg-white/[0.08] ring-2 ring-navy-deep" />
          ))}
        </div>
        <span className="text-[14px] text-white/80">Dedicated to your account</span>
      </div>
      <p className="mt-4 text-[14px] text-white/65">Not a shared, rotating pool.</p>
      <div className="mt-6">
        <Path steps={["Direct oversight", "Team lead"]} />
      </div>
    </Card>
  );
}
