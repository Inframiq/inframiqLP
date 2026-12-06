import IqMark from "@/components/brand/IqMark";
import { partOfLine } from "@/lib/iq/geometry";
import type { Line } from "@/lib/site";

/** Each business line's part of the mark: products = dot, websites = bowl,
 *  operations = stem. Used in place of generic icons. */
export default function PillarGlyph({
  line,
  className = "h-4 w-auto",
  mode = "solid",
}: {
  line: Line;
  className?: string;
  mode?: "solid" | "outline";
}) {
  return <IqMark parts={[partOfLine[line]]} mode={mode} className={className} strokeWidth={1.25} pad={mode === "outline" ? 2 : 0} />;
}
