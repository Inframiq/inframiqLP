// Next.js remounts template.tsx on every navigation, so the CSS entrance
// replays per route. Pure CSS (not Framer's server-rendered opacity:0): the
// page is visible at first paint, with or without JavaScript.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
