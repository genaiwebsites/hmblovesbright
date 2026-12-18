/**
 * Howrah Bridge in side elevation, drawn in metres: 705 long, 82 high, 457 between
 * the towers. Panel spacing, chord heights, the K bracing and its joint plates are
 * traced by eye from a side-on photograph, so treat those as close, not surveyed.
 */
type P = [x: number, h: number]; // h = height above the straight bottom chord

const CHORD = 87; // y of the bottom chord in the drawing
const GROUND = 102;
const DECK = -8.5;

// Half the bridge, from the far anchorage to midspan; the other half is its mirror.
const ANCHOR: P[] = [[0, 14.5], [24.75, 31], [49.5, 47], [74.25, 63]];
const TOWER: P = [99, 82];
const ARM: P[] = [[128, 67.5], [157, 56.5], [186, 46.5], [209.7, 40], [233.4, 34.5]];
const SPAN: P[] = [[256.5, 31], [280.3, 29.8], [304.1, 29.3], [327.5, 29.2]]; // ends on the centre column
const MID = TOWER[0] + 457 / 2;

const n = (v: number) => +v.toFixed(1);
const pt = ([x, h]: P) => `${n(x)} ${n(CHORD - h)}`;
const line = (...p: P[]) => `M${p.map(pt).join("L")}`;
const foot = ([x]: P): P => [x, 0];
const between = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const disc = ([x, h]: P, r: number) => `M${n(x - r)} ${n(CHORD - h)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/** A built-up column: two flanges with zigzag lacing between them. */
const laced = (x: number, from: number, to: number, w: number) => {
  const steps = Math.max(2, Math.round((to - from) / (w * 1.5)));
  const zig = Array.from({ length: steps + 1 }, (_, i): P => [x + (i % 2 ? w / 2 : -w / 2), from + ((to - from) * i) / steps]);
  return { flanges: line([x - w / 2, from], [x - w / 2, to]) + line([x + w / 2, from], [x + w / 2, to]), lacing: line(...zig) };
};

const main: string[] = []; // diagonals
const sub: string[] = []; // secondary bracing
const flanges: string[] = [];
const lacing: string[] = [];
const hangers: string[] = [];
const plates: string[] = []; // gusset plates at the joints
const hang = (x: number) => hangers.push(line([x, 0], [x, DECK]));

/** Where the diagonals meet a column, a little above its middle and higher on the short ones. */
const knee = ([x, h]: P): P => [x, h * (h > 45 ? 0.56 : h > 36 ? 0.6 : h > 33 ? 0.68 : 0.56)];

/** One K panel: from the tower side's top to the next column's knee, and back down to the tower side's foot. */
const kPanel = (near: P, far: P) => {
  const elbow = between(knee(far), foot(near), 0.5);
  main.push(line(near, knee(far), foot(near)));
  sub.push(line(elbow, foot(elbow)), line(elbow, near === TOWER ? foot(far) : knee(near)));
  plates.push(disc(knee(far), 1.7), disc(elbow, 1.3));
  hang(elbow[0]);
};

const arms = [[TOWER, ...ARM], [TOWER, ...[...ANCHOR].reverse().slice(0, -1)]];
for (const arm of arms) arm.slice(1).forEach((far, i) => kPanel(arm[i], far));

for (const [x, h] of [...ANCHOR.slice(1), ...ARM]) {
  const c = laced(x, 0, h, h > 45 ? 3 : 2.3);
  flanges.push(c.flanges);
  lacing.push(c.lacing);
  hang(x);
}

// The end panel at the anchorage, with its short end post.
const [END, FIRST] = ANCHOR;
main.push(line(END, foot(END)), line(END, foot(FIRST)));
sub.push(line(between(END, foot(FIRST), 0.5), between(END, FIRST, 0.5)), line(knee(FIRST), between(END, foot(FIRST), 0.5)));

// The last arm panel, leaning the other way to meet the suspended span.
const tail = ARM[ARM.length - 1];
const lean = between(SPAN[0], foot(tail), 0.5);
main.push(line(SPAN[0], foot(tail)));
sub.push(line(lean, foot(lean)), line(lean, knee(tail)));
plates.push(disc(lean, 1.3));
hang(lean[0]);

// The suspended span: three crossed panels, then the centre column.
SPAN.slice(1).forEach((next, i) => {
  const prev = SPAN[i];
  const node: P = [(prev[0] + next[0]) / 2, 13.5];
  main.push(line(prev, node, foot(next)), line(node, foot(prev)));
  sub.push(line([node[0], (prev[1] + next[1]) / 2], foot(node)));
  if (i < 2) sub.push(line(node, [next[0], node[1]]));
  plates.push(disc(node, 1.3));
  hang(node[0]);
});
for (const [x, h] of SPAN) {
  flanges.push(laced(x, 0, h, 1.6).flanges);
  hang(x);
}

const topChord = line(...ANCHOR, TOWER, ...ARM, ...SPAN);
const bottomChord = line(foot(END), [MID, 0]);
const tower = laced(TOWER[0], 4, 78, 5.4);
const join = (a: string[]) => a.join("");

function Truss() {
  return (
    <>
      <path d={topChord} strokeWidth="2.6" />
      <path d={bottomChord} strokeWidth="2.1" />
      <path d={join(main)} strokeWidth="1.5" />
      <path d={join(flanges)} strokeWidth="0.8" />
      <path d={join(sub)} strokeWidth="0.85" />
      <path d={join(plates)} fill="currentColor" stroke="none" />
    </>
  );
}

const Half = () => (
  <>
    {/* The second truss, across the roadway, seen just past the first. */}
    <g transform="translate(5.5 0.6)" opacity="0.34">
      <Truss />
    </g>
    <Truss />
    <path d={join(lacing)} strokeWidth="0.45" />
    <path d={join(hangers)} strokeWidth="0.7" />
    {/* Tower: battered legs, lacing, saddle at the peak, stone monolith below. */}
    <path d={tower.flanges} strokeWidth="1.8" />
    <path d={line([TOWER[0] - 1.7, 0], [TOWER[0] - 1.7, 79])} strokeWidth="2.6" />
    <path d={tower.lacing} strokeWidth="0.8" />
    <path d={`M${TOWER[0] - 4.4} ${CHORD - 77}l2.4-6h4l2.4 6z`} fill="currentColor" stroke="none" />
    <path d={`M${TOWER[0] - 6} ${CHORD - 4}h12l2.5 ${GROUND - CHORD + 4}h-17z`} fill="currentColor" stroke="none" />
    <path d={`M-4 ${CHORD - 1}h9l1.5 ${GROUND - CHORD + 1}h-12z`} fill="currentColor" stroke="none" />
    {/* The road, hung below the trusses and running on to the bank, with its railing. */}
    <path d={line([-25, DECK], [MID, DECK])} strokeWidth="2.4" />
    <path d={line([-25, DECK + 3.2], [MID, DECK + 3.2])} strokeWidth="0.5" />
    <path d={line([-25, DECK + 2.2], [MID, DECK + 2.2])} strokeWidth="1.8" strokeDasharray="0.4 2.2" />
  </>
);

export const HOWRAH_RATIO = "705 / 100";

export const HowrahBridge = () => (
  <svg viewBox="-25 2 705 100" className="size-full overflow-visible" fill="none" stroke="currentColor" strokeLinejoin="round" aria-hidden>
    <Half />
    <g transform={`translate(${MID * 2} 0) scale(-1 1)`}>
      <Half />
    </g>
  </svg>
);
