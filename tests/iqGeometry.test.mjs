import { test } from "node:test";
import assert from "node:assert/strict";
import { MARK, VIEWBOX, samplePart, pointInPolygon, partBounds, polygonPath, partOfLine } from "../src/lib/iq/geometry.ts";

test("every sampled point lies inside its part's traced outline", () => {
  for (const part of ["dot", "stem", "bowl"]) {
    const pts = samplePart(part, 400, 7);
    assert.equal(pts.length, 400);
    for (const p of pts) assert.ok(pointInPolygon(p, MARK[part]), `${part} point ${p.x},${p.y} outside`);
  }
});

test("sampled points stay inside the logo's pixel box", () => {
  for (const part of ["dot", "stem", "bowl"]) {
    for (const p of samplePart(part, 300, 3)) {
      assert.ok(p.x >= 0 && p.x <= VIEWBOX.w && p.y >= 0 && p.y <= VIEWBOX.h);
    }
  }
});

test("sampling is deterministic per seed and differs across seeds", () => {
  assert.deepEqual(samplePart("bowl", 50, 11), samplePart("bowl", 50, 11));
  assert.notDeepEqual(samplePart("bowl", 50, 11), samplePart("bowl", 50, 12));
});

test("parts match the logo's layout: dot top-left, stem left, bowl right and lowest", () => {
  const dot = partBounds("dot"), stem = partBounds("stem"), bowl = partBounds("bowl");
  assert.ok(dot.maxY < stem.minY + 10, "dot sits above the stem");
  assert.ok(stem.minX < bowl.minX, "stem starts left of the bowl");
  assert.ok(bowl.maxY > stem.maxY, "bowl's descender is the lowest point");
});

test("polygonPath emits a closed SVG path starting at the first point", () => {
  const d = polygonPath([{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }]);
  assert.match(d, /^M0 0/);
  assert.match(d, /Z$/);
});

test("each business line maps to one part of the mark", () => {
  assert.deepEqual(partOfLine, { products: "dot", websites: "bowl", operations: "stem" });
});
