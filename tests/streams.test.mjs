import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_FRAMES, DESKTOP_FRAMES, heroLayout, bezierPoint, markBox, fitTransform, pickFrame } from "../src/lib/hero/streams.ts";

const LINES = ["products", "websites", "operations"];
const inside = (p, b) => p.x >= b.minX && p.x <= b.maxX && p.y >= b.minY && p.y <= b.maxY;

for (const f of DESKTOP_FRAMES) {
  test(`${f}: streams start where their labels end, in products, websites, operations order`, () => {
    const L = heroLayout(f);
    for (const l of LINES) {
      assert.equal(L.origins[l].x, L.labelEnd, `${l} starts at the label's end`);
      assert.ok(L.origins[l].x <= HERO_FRAMES[f].w * 0.2);
    }
    assert.ok(L.origins.products.y < L.origins.websites.y);
    assert.ok(L.origins.websites.y < L.origins.operations.y);
    assert.ok(L.origins.operations.y <= HERO_FRAMES[f].h - 40, "lowest stream stays inside the frame");
  });

  test(`${f}: each stream starts at its origin and ends inside the mark`, () => {
    const L = heroLayout(f);
    const box = markBox(L.mark);
    for (const l of LINES) {
      assert.deepEqual(L.paths[l][0], L.origins[l]);
      assert.ok(inside(L.paths[l][3], box), `${l} ends inside the mark`);
    }
  });

  test(`${f}: the mark sits right, clear of the edge and the headline column`, () => {
    const { w, h } = HERO_FRAMES[f];
    const box = markBox(heroLayout(f).mark);
    assert.ok(box.maxX <= w - 64);
    assert.ok(box.minX >= w * 0.6);
    assert.ok(box.minY >= 64 && box.maxY <= h - 24, "mark clears the nav and the bottom");
  });
}

test("pickFrame chooses the desktop frame nearest the box's aspect ratio", () => {
  assert.equal(pickFrame(1440, 900), "desktop");
  assert.equal(pickFrame(1920, 980), "wide");
  assert.equal(pickFrame(1024, 820), "tall");
  assert.equal(pickFrame(390, 460), "mobile");
});

test("mobile: the mark sits right like desktop, and the streams enter below it", () => {
  const { w } = HERO_FRAMES.mobile;
  const L = heroLayout("mobile");
  const box = markBox(L.mark);
  assert.ok(box.maxX <= w - 20 && box.maxX >= w - 48, "right-aligned with a margin");
  assert.ok(box.minX > L.labelEnd - 20, "mark clears the label column");
  for (const l of LINES) {
    assert.ok(L.origins[l].y > box.maxY - 40, `${l} enters low`);
    assert.equal(L.origins[l].x, L.labelEnd);
  }
});

test("bezierPoint returns the end points at t=0 and t=1", () => {
  const b = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 20, y: 10 }, { x: 30, y: 30 }];
  assert.deepEqual(bezierPoint(b, 0), b[0]);
  assert.deepEqual(bezierPoint(b, 1), b[3]);
});

test("fitTransform fits the whole frame, anchored bottom-left (SVG xMinYMax meet)", () => {
  const t = fitTransform(HERO_FRAMES.desktop, { w: 1440, h: 980 });
  assert.ok(t.scale * 1440 <= 1440 + 0.01 && t.scale * 900 <= 980 + 0.01, "nothing is cropped");
  assert.equal(t.dx, 0);
  assert.ok(Math.abs(t.dy + 900 * t.scale - 980) < 0.01, "bottom edges coincide");
});

test("desktop streams stay flat under the copy until they pass the button row", () => {
  const L = heroLayout("desktop");
  for (const l of LINES) {
    const p = bezierPoint(L.paths[l], 0.35);
    assert.ok(L.origins[l].y - p.y < 40, `${l} has barely risen by t=0.35`);
  }
});

test("mobile streams travel right before rising", () => {
  const L = heroLayout("mobile");
  for (const l of LINES) {
    const p = bezierPoint(L.paths[l], 0.3);
    assert.ok(p.x > L.origins[l].x + 40 && L.origins[l].y - p.y < 30, `${l} flat at first`);
  }
});

import { laneBezier, arcLut, pointAtLength, introProgress, builtParts, displace, streamDensity, INTRO } from "../src/lib/hero/streams.ts";

test("laneBezier keeps the stream's shape but shifts its start and landing", () => {
  const b = [{ x: 0, y: 100 }, { x: 50, y: 100 }, { x: 80, y: 60 }, { x: 100, y: 0 }];
  const l = laneBezier(b, 6, 4);
  assert.deepEqual(l[0], { x: 0, y: 106 });
  assert.equal(l[3].y, 4);
});

test("arcLut measures length and pointAtLength walks it evenly", () => {
  const b = [{ x: 0, y: 0 }, { x: 33, y: 0 }, { x: 66, y: 0 }, { x: 100, y: 0 }];
  const lut = arcLut(b, 50);
  assert.ok(Math.abs(lut.length - 100) < 0.01);
  const mid = pointAtLength(lut, 50);
  assert.ok(Math.abs(mid.x - 50) < 0.5 && Math.abs(mid.y) < 0.01);
  assert.deepEqual(pointAtLength(lut, 999), lut.pts[lut.pts.length - 1]);
});

test("intro draws websites first, then operations, then products, each reaching 1", () => {
  assert.equal(introProgress("websites", 0), 0);
  assert.ok(introProgress("websites", 400) > introProgress("operations", 400));
  assert.ok(introProgress("operations", 600) > introProgress("products", 600));
  for (const l of ["products", "websites", "operations"]) assert.equal(introProgress(l, INTRO.total), 1);
});

test("each mark part is built once its stream has arrived", () => {
  assert.deepEqual(builtParts(0), []);
  assert.deepEqual(builtParts(INTRO.total).sort(), ["bowl", "dot", "stem"]);
  const mid = builtParts(INTRO.start.operations + INTRO.duration);
  assert.ok(mid.includes("bowl") && mid.includes("stem") && !mid.includes("dot"));
});

test("displace pushes points away from the cursor inside the radius only", () => {
  const c = { x: 100, y: 100 };
  const near = displace({ x: 110, y: 100 }, c, 120, 18);
  assert.ok(near.x > 0 && Math.abs(near.y) < 1e-9, "pushed directly away");
  assert.deepEqual(displace({ x: 300, y: 100 }, c, 120, 18), { x: 0, y: 0 });
  assert.ok(Math.hypot(near.x, near.y) <= 18);
});

test("touch/narrow screens get a lighter stream density", () => {
  const d = streamDensity(false), m = streamDensity(true);
  assert.ok(m.laneSamples < d.laneSamples && m.waveSamples < d.waveSamples && m.dotSpacing >= d.dotSpacing);
});
