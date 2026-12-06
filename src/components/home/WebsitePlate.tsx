import type { CSSProperties, ReactNode } from "react";

// An illustrative layout of the kind of site we build - drawn as a coded
// wireframe in the websites stream's texture (structured hairlines), never
// a screenshot of client work. Each plate: a desktop browser and an
// overlapping phone, the lines drawing themselves in on view.

export type PlateKind = "hotel" | "school" | "restaurant";

type Css = CSSProperties & Record<`--${string}`, string>;

/** Collects shapes with a running draw-in delay. */
function drawer(step = 28, start = 0) {
  let n = 0; // draw order (delay)
  let k = 0; // React keys, always unique
  const d = () => ({ "--d": `${start + n++ * step}ms` }) as Css;
  const common = { pathLength: 100, className: "stroke-draw", vectorEffect: "non-scaling-stroke" as const };
  return {
    R: (x: number, y: number, w: number, h: number, r = 2) => <rect key={`r${k++}`} x={x} y={y} width={w} height={h} rx={r} {...common} style={d()} />,
    L: (x1: number, y1: number, x2: number, y2: number) => <line key={`l${k++}`} x1={x1} y1={y1} x2={x2} y2={y2} {...common} style={d()} />,
    C: (cx: number, cy: number, r: number) => <circle key={`c${k++}`} cx={cx} cy={cy} r={r} {...common} style={d()} />,
    /** Diagonal hairline fill: the "image" placeholder. */
    H: (x: number, y: number, w: number, h: number, gap = 9) => {
      const lines: ReactNode[] = [];
      const at = n;
      for (let o = -h; o < w; o += gap) {
        const x1 = Math.max(x, x + o);
        const y1 = y + Math.max(0, -o);
        const len = Math.min(w - (x1 - x), h - (y1 - y));
        // The hatch draws as one quick sweep, not one step per line.
        const style = { "--d": `${start + at * step + lines.length * 6}ms` } as Css;
        lines.push(<line key={`h${k++}`} x1={x1} y1={y1} x2={x1 + len} y2={y1 + len} {...common} style={style} />);
      }
      n += 2;
      return <g key={`hg${k++}`} opacity={0.35}>{lines}</g>;
    },
  };
}

const T = ({ x, y, children, size = 8.5, anchor = "start" }: { x: number; y: number; children: string; size?: number; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fill="var(--mute)" stroke="none" fontFamily="var(--font-geist-mono), monospace" letterSpacing={0.6} className="fade-in" style={{ "--d": "500ms" } as Css}>
    {children}
  </text>
);
const Fill = ({ x, y, w, h, r = 3, label }: { x: number; y: number; w: number; h: number; r?: number; label?: string }) => (
  <g className="fade-in" style={{ "--d": "700ms" } as Css}>
    <rect x={x} y={y} width={w} height={h} rx={r} fill="var(--navy)" stroke="none" />
    {label && (
      <text x={x + w / 2} y={y + h / 2 + 3} fontSize={8} textAnchor="middle" fill="white" stroke="none" fontFamily="var(--font-geist-mono), monospace" letterSpacing={0.6}>
        {label}
      </text>
    )}
  </g>
);

function Nav({ s, w }: { s: ReturnType<typeof drawer>; w: number }) {
  return (
    <>
      {s.R(20, 16, 54, 12, 2)}
      {s.L(w - 250, 22, w - 222, 22)}
      {s.L(w - 205, 22, w - 177, 22)}
      {s.L(w - 160, 22, w - 132, 22)}
      {s.R(w - 104, 13, 84, 18, 9)}
      {s.L(0, 44, w, 44)}
    </>
  );
}

function Desktop({ kind }: { kind: PlateKind }) {
  const W = 600;
  const s = drawer(26);
  const body: ReactNode[] = [];
  if (kind === "hotel") {
    body.push(s.H(20, 60, 560, 150), s.R(20, 60, 560, 150, 4), s.L(48, 120, 300, 120), s.L(48, 140, 240, 140));
    body.push(<rect key="bg" x={48} y={168} width={504} height={64} rx={6} fill="white" stroke="none" className="fade-in" style={{ "--d": "300ms" } as Css} />, s.R(48, 168, 504, 64, 6));
    body.push(s.R(64, 186, 120, 30, 3), s.R(196, 186, 120, 30, 3), s.R(328, 186, 90, 30, 3));
    body.push(<T key="t1" x={72} y={182}>CHECK-IN</T>, <T key="t2" x={204} y={182}>CHECK-OUT</T>, <T key="t3" x={336} y={182}>GUESTS</T>);
    body.push(<Fill key="f" x={430} y={186} w={108} h={30} label="AVAILABILITY" />);
    body.push(s.H(20, 252, 176, 92, 10), s.R(20, 252, 176, 92, 4), s.H(212, 252, 176, 92, 10), s.R(212, 252, 176, 92, 4), s.H(404, 252, 176, 92, 10), s.R(404, 252, 176, 92, 4));
  } else if (kind === "school") {
    body.push(s.L(20, 84, 260, 84), s.L(20, 104, 230, 104), s.L(20, 124, 200, 124), s.L(20, 152, 250, 152), s.L(20, 164, 220, 164));
    body.push(s.H(300, 60, 280, 140), s.R(300, 60, 280, 140, 4));
    body.push(<T key="t0" x={20} y={70}>ADMISSIONS OPEN</T>);
    body.push(s.R(20, 220, 560, 128, 6), <T key="t1" x={40} y={244}>ADMISSIONS ENQUIRY</T>);
    body.push(s.R(40, 256, 160, 28, 3), s.R(216, 256, 160, 28, 3), s.R(392, 256, 168, 28, 3), s.R(40, 296, 336, 34, 3));
    body.push(<T key="t2" x={48} y={274}>PARENT NAME</T>, <T key="t3" x={224} y={274}>GRADE</T>, <T key="t4" x={400} y={274}>EMAIL</T>);
    body.push(<Fill key="f" x={392} y={296} w={168} h={34} label="SEND ENQUIRY" />);
  } else {
    body.push(s.H(20, 60, 560, 120), s.R(20, 60, 560, 120, 4), s.L(220, 112, 380, 112), s.L(250, 130, 350, 130));
    body.push(<T key="t0" x={20} y={206}>MENU</T>);
    const items = [0, 1, 2, 3, 4];
    items.forEach((k) => {
      const y = 226 + k * 24;
      body.push(s.L(20, y, 120 + (k % 3) * 22, y));
      body.push(<line key={`dl${k}`} x1={150 + (k % 3) * 22} y1={y} x2={300} y2={y} strokeDasharray="1 4" className="fade-in" style={{ "--d": "600ms" } as Css} />);
      body.push(s.L(312, y, 334, y));
    });
    body.push(s.R(372, 200, 208, 148, 6), <T key="t1" x={388} y={222}>RESERVE A TABLE</T>);
    body.push(s.R(388, 234, 84, 26, 3), s.R(480, 234, 84, 26, 3), s.R(388, 268, 176, 26, 3));
    body.push(<T key="t2" x={394} y={251}>DATE</T>, <T key="t3" x={486} y={251}>TIME</T>, <T key="t4" x={394} y={285}>PARTY OF 2</T>);
    body.push(<Fill key="f" x={388} y={306} w={176} h={28} label="BOOK" />);
  }
  return (
    <svg viewBox={`0 0 ${W} 364`} className="block h-auto w-full" fill="none" stroke="rgba(14,20,36,0.5)" strokeWidth={1} aria-hidden data-reveal="">
      <Nav s={s} w={W} />
      {body}
    </svg>
  );
}

function Phone({ kind }: { kind: PlateKind }) {
  const s = drawer(30, 380);
  const body: ReactNode[] = [];
  if (kind === "hotel") {
    body.push(s.H(14, 52, 152, 96), s.R(14, 52, 152, 96, 4), s.L(26, 104, 120, 104), s.R(14, 162, 152, 26, 3), s.R(14, 196, 152, 26, 3));
    body.push(<T key="a" x={20} y={179} size={7.5}>CHECK-IN</T>, <T key="b" x={20} y={213} size={7.5}>GUESTS</T>);
    body.push(<Fill key="f" x={14} y={232} w={152} h={28} label="AVAILABILITY" />);
  } else if (kind === "school") {
    body.push(<T key="a" x={14} y={60} size={7.5}>ADMISSIONS OPEN</T>, s.L(14, 76, 130, 76), s.L(14, 92, 110, 92), s.H(14, 106, 152, 70), s.R(14, 106, 152, 70, 4));
    body.push(s.R(14, 188, 152, 24, 3), s.R(14, 218, 152, 24, 3));
    body.push(<Fill key="f" x={14} y={250} w={152} h={26} label="SEND ENQUIRY" />);
  } else {
    body.push(s.H(14, 52, 152, 80), s.R(14, 52, 152, 80, 4), <T key="a" x={14} y={152} size={7.5}>MENU</T>);
    [0, 1, 2].forEach((k) => body.push(s.L(14, 168 + k * 18, 90, 168 + k * 18), s.L(140, 168 + k * 18, 166, 168 + k * 18)));
    body.push(<Fill key="f" x={14} y={232} w={152} h={28} label="RESERVE" />);
  }
  return (
    <div className="phone rounded-[26px] bg-white p-[7px] ring-1 ring-rule-strong shadow-[0_30px_60px_-30px_rgba(14,20,36,0.4)]">
      <svg viewBox="0 0 180 300" className="block h-auto w-full rounded-[20px] bg-white" fill="none" stroke="rgba(14,20,36,0.5)" strokeWidth={1} aria-hidden data-reveal="">
        <rect x={68} y={10} width={44} height={10} rx={5} fill="rgba(14,20,36,0.12)" stroke="none" />
        {s.R(14, 30, 34, 10, 2)}
        {s.L(140, 32, 166, 32)}
        {s.L(140, 37, 160, 37)}
        {body}
      </svg>
    </div>
  );
}

const LABEL: Record<PlateKind, string> = { hotel: "Hotel", school: "School", restaurant: "Restaurant" };

export default function WebsitePlate({ kind, flip = false }: { kind: PlateKind; flip?: boolean }) {
  return (
    <figure className="relative pb-[18%]">
      <figcaption className="t-eyebrow mb-4 flex items-center gap-3 text-mute">
        <span className="h-px w-6 bg-rule-strong" aria-hidden />
        {LABEL[kind]}
      </figcaption>
      <div className="overflow-hidden rounded-[12px] bg-white ring-1 ring-rule shadow-[0_30px_60px_-40px_rgba(14,20,36,0.3)]">
        <div className="flex h-8 items-center gap-1.5 border-b border-rule px-3.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-[#dfe2e8]" />
          <span className="h-2 w-2 rounded-full bg-[#dfe2e8]" />
          <span className="h-2 w-2 rounded-full bg-[#dfe2e8]" />
          <span className="ml-3 font-mono text-[10px] text-mute">{LABEL[kind].toLowerCase()} · example layout</span>
        </div>
        <div className="p-3 sm:p-4">
          <Desktop kind={kind} />
        </div>
      </div>
      <div className={`absolute bottom-0 w-[34%] max-w-[210px] ${flip ? "left-[4%]" : "right-[4%]"}`}>
        <Phone kind={kind} />
      </div>
    </figure>
  );
}
