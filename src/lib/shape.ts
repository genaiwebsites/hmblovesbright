export type Pt = readonly [number, number];
export type Shape = { cx: number; cy: number; pts: Pt[] }; // points are relative to the centre

const N = 96;

/** N points evenly spaced along the outline, clockwise, starting at the top, relative to the centre. */
export function outline(poly: readonly Pt[], scale = 1, dx = 0, dy = 0): Shape {
  let p = poly.map(([x, y]) => [x * scale + dx, y * scale + dy] as Pt);
  const area = p.reduce((s, [x, y], i) => {
    const [x2, y2] = p[(i + 1) % p.length];
    return s + x * y2 - x2 * y;
  }, 0);
  if (area < 0) p = p.slice().reverse();
  const xs = p.map((q) => q[0]);
  const ys = p.map((q) => q[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  let top = 0;
  p.forEach((q, i) => {
    if (q[1] < p[top][1]) top = i;
  });
  p = [...p.slice(top), ...p.slice(0, top)];
  const seg = p.map((q, i) => Math.hypot(p[(i + 1) % p.length][0] - q[0], p[(i + 1) % p.length][1] - q[1]));
  const total = seg.reduce((a, b) => a + b, 0);
  const pts: Pt[] = [];
  let i = 0;
  let run = 0;
  for (let n = 0; n < N; n++) {
    const want = (n / N) * total;
    while (run + seg[i] < want) run += seg[i++];
    const t = seg[i] ? (want - run) / seg[i] : 0;
    const a = p[i];
    const b = p[(i + 1) % p.length];
    pts.push([a[0] + (b[0] - a[0]) * t - cx, a[1] + (b[1] - a[1]) * t - cy]);
  }
  return { cx, cy, pts };
}

export const circle = (cx: number, cy: number, r: number): Shape => ({
  cx,
  cy,
  pts: Array.from({ length: N }, (_, n) => {
    const a = (n / N) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(a) * r, Math.sin(a) * r] as Pt;
  }),
});

/** Travel from a to b along an arc, passing through a ball of radius r on the way. */
export function travel(a: Shape, b: Shape, t: number, r: number, lift: number): string {
  const ball = circle(0, 0, r).pts;
  const x = a.cx + (b.cx - a.cx) * t;
  const y = a.cy + (b.cy - a.cy) * t - Math.sin(Math.PI * t) * lift;
  const half = t < 0.35 ? t / 0.35 : t > 0.65 ? (1 - t) / 0.35 : 1;
  const e = half * half * (3 - 2 * half); // 0 = resting shape, 1 = ball
  const from = t < 0.5 ? a.pts : b.pts;
  return (
    "M" +
    from.map((p, i) => `${(x + p[0] + (ball[i][0] - p[0]) * e).toFixed(1)} ${(y + p[1] + (ball[i][1] - p[1]) * e).toFixed(1)}`).join("L") +
    "Z"
  );
}
