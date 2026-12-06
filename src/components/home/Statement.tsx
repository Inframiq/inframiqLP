import type { CSSProperties } from "react";

type Css = CSSProperties & Record<`--${string}`, string | number>;

// The thesis, read as you scroll: each word lights from 18% to full as the
// paragraph crosses the viewport. Pure CSS scroll-driven animation (see
// .stmt in globals.css) - no JS, no hydration cost. Browsers without
// scroll timelines, no-JS and reduced-motion visitors get full-opacity text.
// The three lines of work are underlined in their stream's texture.

type Piece = string | { text: string; line: "products" | "websites" | "operations" };

const PIECES: Piece[] = [
  "We build",
  { text: "software products,", line: "products" },
  "design",
  { text: "websites", line: "websites" },
  "for local businesses, and run the",
  { text: "support lines", line: "operations" },
  "that keep customers answered.",
];

const TEXT = PIECES.map((p) => (typeof p === "string" ? p : p.text)).join(" ");

export default function Statement() {
  const words: { w: string; line?: string; last: boolean }[] = [];
  for (const p of PIECES) {
    const ws = (typeof p === "string" ? p : p.text).split(" ");
    ws.forEach((w, i) => words.push({ w, line: typeof p === "string" ? undefined : p.line, last: i === ws.length - 1 }));
  }
  const n = words.length;

  return (
    <section data-nav-theme="light" className="relative bg-paper" aria-label="What Inframiq does">
      <div className="frame py-[clamp(112px,20vh,240px)]">
        <p className="stmt max-w-[22ch] text-[clamp(32px,4.4vw,68px)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
          <span className="sr-only">{TEXT}</span>
          {words.map((x, i) => {
            const next = words[i + 1];
            const joined = x.line && next?.line === x.line;
            return (
              <span key={i} aria-hidden>
                <span className={`stmt-w ${x.line ? `tex tex-${x.line}` : ""}`} style={{ "--k": (i / n).toFixed(3) } as Css}>
                  {x.w}
                  {joined ? " " : null}
                </span>
                {!joined && i < n - 1 ? " " : null}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
