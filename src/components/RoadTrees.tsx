/**
 * Detailed silhouette flora for the Kolkata-to-Burdwan highway backdrop:
 * coconut palms (narkel), tall palmyra palms (taal), spreading banyan/mango
 * canopy trees, bamboo clumps, and low roadside hedgerows.
 *
 * All geometry is generated deterministically at module load so scroll-linked
 * parallax renders cleanly with zero runtime layout work.
 */

const n = (v: number) => +v.toFixed(1);

/** Builds a curved, tapered palm trunk polygon with subtle annular leaf-scar notches. */
function buildPalmTrunk(x0: number, y0: number, x1: number, y1: number, cx: number, cy: number, rBase: number, rTop: number, notches: number) {
  const left: string[] = [];
  const right: string[] = [];
  const steps = Math.max(12, notches * 2);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    // Quadratic Bezier point + tangent
    const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
    const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
    const dx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    // Slight flare at the very base and subtle sawtooth bark ridges along the shaft
    const flare = t < 0.14 ? (1 - t / 0.14) * 2.4 : 0;
    const ridge = i > 1 && i < steps - 1 && i % 2 === 1 ? 0.85 : 0;
    const r = rBase + (rTop - rBase) * t + flare + ridge;

    left.push(`${i === 0 ? "M" : "L"}${n(x + nx * r)} ${n(y + ny * r)}`);
    right.unshift(`L${n(x - nx * r)} ${n(y - ny * r)}`);
  }

  return `${left.join("")}${right.join("")}Z`;
}

/** Builds a feathery coconut palm frond: curved rachis spine + densely packed drooping leaflets. */
function buildCoconutFrond(ox: number, oy: number, angleDeg: number, length: number, droop: number, leaflets: number, flipSide = 1) {
  const rad = (angleDeg * Math.PI) / 180;
  const ex = ox + Math.cos(rad) * length;
  const ey = oy + Math.sin(rad) * length + droop;
  const cx = ox + Math.cos(rad) * length * 0.56;
  const cy = oy + Math.sin(rad) * length * 0.42 - Math.abs(length) * 0.12;

  const parts: string[] = [`M${n(ox)} ${n(oy)}Q${n(cx)} ${n(cy)} ${n(ex)} ${n(ey)}`];

  for (let i = 2; i <= leaflets; i++) {
    const t = i / (leaflets + 1);
    const mt = 1 - t;
    const px = mt * mt * ox + 2 * mt * t * cx + t * t * ex;
    const py = mt * mt * oy + 2 * mt * t * cy + t * t * ey;

    // Tangent direction along the frond so leaflets sweep backward & hang with gravity
    const tx = 2 * mt * (cx - ox) + 2 * t * (ex - cx);
    const ty = 2 * mt * (cy - oy) + 2 * t * (ey - cy);
    const tLen = Math.hypot(tx, ty) || 1;
    const ux = tx / tLen;
    const uy = ty / tLen;

    // Envelope: short near stem base and tip, fullest in the middle
    const env = Math.sin(Math.PI * Math.pow(t, 0.85));
    const bladeLen = length * (0.13 + 0.21 * env);
    const bladeW = 1.6 + 1.2 * env;

    // Primary downward-sweeping leaflet
    const side = flipSide * (angleDeg > -95 && angleDeg < 90 ? 1 : -1);
    const bx = px + ux * bladeLen * 0.22 - uy * side * bladeLen * 0.25;
    const by = py + bladeLen * 0.92 + uy * bladeLen * 0.15;
    const bmx = (px + bx) * 0.5 + ux * bladeLen * 0.18;
    const bmy = (py + by) * 0.5 - bladeLen * 0.1;

    parts.push(
      `M${n(px - ux * bladeW * 0.5)} ${n(py)}Q${n(bmx)} ${n(bmy)} ${n(bx)} ${n(by)}Q${n(bmx - ux * bladeW * 0.6)} ${n(bmy + 1.5)} ${n(px + ux * bladeW * 0.5)} ${n(py)}Z`
    );

    // Secondary upper-edge tuft on rising fronds for fuller silhouette density
    if (i % 2 === 0 && Math.abs(Math.sin(rad)) < 0.82) {
      const ux2 = px + ux * bladeLen * 0.3 + uy * side * bladeLen * 0.35;
      const uy2 = py - bladeLen * 0.42 + Math.abs(ux) * bladeLen * 0.12;
      parts.push(`M${n(px)} ${n(py)}Q${n((px + ux2) * 0.5)} ${n((py + uy2) * 0.5 - 2)} ${n(ux2)} ${n(uy2)}L${n(px + ux * 1.4)} ${n(py + uy * 1.4)}Z`);
    }
  }

  return parts.join("");
}

/** Pre-computed coconut palm variants (leaning left, upright, wind-swept right). */
const COCONUT_VARIANTS = [
  {
    vb: "0 0 180 280",
    trunk: buildPalmTrunk(86, 280, 96, 66, 78, 170, 6.2, 2.8, 16),
    crown: [96, 65] as const,
    coconuts: [
      [92, 70, 3.2],
      [98, 71, 3.3],
      [95, 74, 3.1],
    ] as const,
    fronds: [
      [-168, 66, 24, 15],
      [-145, 72, 16, 16],
      [-118, 64, 10, 14],
      [-92, 54, 8, 13],
      [-62, 62, 10, 14],
      [-34, 74, 18, 16],
      [-10, 68, 25, 15],
      [14, 52, 28, 12],
      [162, 50, 26, 12],
    ] as const,
  },
  {
    vb: "0 0 180 280",
    trunk: buildPalmTrunk(92, 280, 86, 64, 98, 172, 6.5, 2.7, 17),
    crown: [86, 63] as const,
    coconuts: [
      [83, 68, 3.2],
      [89, 69, 3.3],
      [86, 72, 3.0],
      [92, 66, 2.9],
    ] as const,
    fronds: [
      [-172, 62, 24, 14],
      [-148, 74, 18, 16],
      [-124, 68, 11, 15],
      [-95, 56, 7, 13],
      [-68, 60, 9, 14],
      [-38, 72, 16, 16],
      [-12, 66, 24, 15],
      [18, 48, 26, 11],
      [158, 46, 24, 11],
    ] as const,
  },
  {
    vb: "0 0 180 280",
    trunk: buildPalmTrunk(82, 280, 108, 68, 86, 168, 6.0, 2.6, 15),
    crown: [108, 67] as const,
    coconuts: [
      [104, 72, 3.1],
      [110, 73, 3.2],
    ] as const,
    fronds: [
      [-164, 68, 26, 15],
      [-140, 72, 17, 16],
      [-112, 62, 10, 14],
      [-84, 52, 7, 12],
      [-54, 60, 11, 14],
      [-26, 70, 18, 16],
      [0, 62, 24, 14],
      [22, 46, 24, 11],
      [154, 50, 26, 11],
    ] as const,
  },
].map((v) => ({
  vb: v.vb,
  trunk: v.trunk,
  crown: v.crown,
  coconuts: v.coconuts,
  frondsPath: v.fronds.map(([a, l, d, c]) => buildCoconutFrond(v.crown[0], v.crown[1], a, l, d, c)).join(""),
}));

/** Builds a tall Bengal Palmyra (Taal) palm with serrated radial fan-fronds. */
function buildPalmyraFanCrown(cx: number, cy: number) {
  const specs = [
    [-165, 34, 24],
    [-140, 38, 26],
    [-112, 36, 24],
    [-86, 34, 24],
    [-58, 37, 25],
    [-30, 36, 25],
    [-6, 33, 24],
    [22, 30, 22],
    [156, 30, 22],
  ];
  return specs
    .map(([deg, len, spread]) => {
      const a0 = ((deg - spread * 0.5) * Math.PI) / 180;
      const a1 = ((deg + spread * 0.5) * Math.PI) / 180;
      const am = (deg * Math.PI) / 180;
      const px = cx + Math.cos(am) * (len * 0.42);
      const py = cy + Math.sin(am) * (len * 0.42);
      const pts: string[] = [`M${n(cx)} ${n(cy)}L${n(px + Math.cos(a0) * len * 0.4)} ${n(py + Math.sin(a0) * len * 0.4)}`];
      const teeth = 5;
      for (let i = 0; i <= teeth; i++) {
        const a = a0 + ((a1 - a0) * i) / teeth;
        const tipR = len * (i % 2 === 0 ? 1 : 0.92);
        const valleyR = len * 0.72;
        pts.push(`L${n(cx + Math.cos(a) * tipR)} ${n(cy + Math.sin(a) * tipR)}`);
        if (i < teeth) {
          const av = a + (a1 - a0) / (teeth * 2);
          pts.push(`L${n(cx + Math.cos(av) * valleyR)} ${n(cy + Math.sin(av) * valleyR)}`);
        }
      }
      pts.push(`L${n(px + Math.cos(a1) * len * 0.4)} ${n(py + Math.sin(a1) * len * 0.4)}Z`);
      return pts.join("");
    })
    .join("");
}

const PALMYRA_VARIANTS = [
  {
    trunk: buildPalmTrunk(68, 320, 72, 46, 66, 180, 7.2, 3.0, 20),
    crown: buildPalmyraFanCrown(72, 46),
  },
  {
    trunk: buildPalmTrunk(74, 320, 68, 44, 77, 175, 7.0, 2.9, 20),
    crown: buildPalmyraFanCrown(68, 44),
  },
];

/** Builds a scalloped, multi-layered foliage lobe for Bengal banyan/mango/rain trees. */
function buildFoliageCanopy(lobes: readonly [cx: number, cy: number, rx: number, ry: number, bumps: number][]) {
  return lobes
    .map(([cx, cy, rx, ry, bumps]) => {
      const pts: string[] = [];
      for (let i = 0; i < bumps; i++) {
        const a0 = (i / bumps) * Math.PI * 2;
        const a1 = ((i + 1) / bumps) * Math.PI * 2;
        const am = (a0 + a1) * 0.5;
        const x0 = cx + Math.cos(a0) * rx;
        const y0 = cy + Math.sin(a0) * ry;
        const x1 = cx + Math.cos(a1) * rx;
        const y1 = cy + Math.sin(a1) * ry;
        const j = 1.14 + ((i * 37) % 10) * 0.015;
        const mx = cx + Math.cos(am) * rx * j;
        const my = cy + Math.sin(am) * ry * j;
        if (i === 0) pts.push(`M${n(x0)} ${n(y0)}`);
        pts.push(`Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`);
      }
      return `${pts.join("")}Z`;
    })
    .join("");
}

/** Spreading Bengal banyan & mango canopy trees with gnarled trunks and aerial roots. */
const CANOPY_VARIANTS = [
  {
    // Wide ancient Bengal Banyan with aerial prop roots
    vb: "0 0 280 220",
    trunk:
      "M116 220 C122 192 125 168 124 140 L102 110 L110 105 L130 132 L134 102 L144 102 L144 134 L172 104 L180 110 L150 144 C150 172 154 195 164 220 Z" +
      // Hanging aerial prop roots reaching from outer boughs
      "M64 128 C63 162 64 192 61 220 H66 C68 192 68 162 68 128 Z" +
      "M204 126 C205 160 206 190 209 220 H204 C202 190 201 160 200 126 Z" +
      "M88 134 C87 166 87 194 85 220 H89 C90 194 90 166 91 134 Z",
    canopy: buildFoliageCanopy([
      [140, 74, 56, 40, 14],
      [82, 92, 48, 34, 12],
      [198, 92, 48, 34, 12],
      [44, 112, 30, 24, 10],
      [234, 110, 32, 24, 10],
      [112, 54, 38, 28, 11],
      [170, 56, 38, 28, 11],
    ]),
  },
  {
    // Dense Bengal Mango / Rain Tree with rounded layered crown
    vb: "0 0 240 210",
    trunk:
      "M104 210 C110 184 112 158 110 132 L86 104 L93 99 L116 124 L120 96 L128 96 L128 126 L154 102 L160 107 L136 136 C136 164 140 186 148 210 Z",
    canopy: buildFoliageCanopy([
      [120, 68, 52, 42, 14],
      [72, 92, 40, 32, 12],
      [168, 90, 42, 32, 12],
      [96, 46, 34, 26, 10],
      [146, 48, 34, 26, 10],
      [46, 108, 26, 22, 9],
      [194, 106, 26, 22, 9],
    ]),
  },
];

/** Builds a Bengal bamboo clump (arching culms + clustered leaf sprays). */
function buildBambooClump() {
  const culms = [
    [60, 200, 34, 24, 48, 108],
    [64, 200, 48, 10, 58, 98],
    [68, 200, 68, 6, 70, 96],
    [72, 200, 88, 14, 78, 102],
    [75, 200, 104, 30, 86, 114],
  ];
  const stems = culms
    .map(([x0, y0, x1, y1, cx, cy]) => `M${x0 - 1.3} ${y0}Q${cx - 1} ${cy} ${x1 - 0.4} ${y1}L${x1 + 0.4} ${y1}Q${cx + 1} ${cy} ${x0 + 1.3} ${y0}Z`)
    .join("");

  const sprays: string[] = [];
  const leafNodes: [number, number, number][] = [
    [40, 56, -145],
    [35, 32, -150],
    [52, 42, -120],
    [50, 18, -125],
    [69, 34, -90],
    [68, 12, -85],
    [82, 44, -55],
    [86, 22, -45],
    [96, 56, -32],
    [101, 36, -25],
  ];
  for (const [lx, ly, baseDeg] of leafNodes) {
    for (const off of [-28, -8, 14, 34]) {
      const a = ((baseDeg + off) * Math.PI) / 180;
      const len = 14 + (Math.abs(off) % 7);
      const ex = lx + Math.cos(a) * len;
      const ey = ly + Math.sin(a) * len + 4;
      const mx = (lx + ex) * 0.5;
      const my = (ly + ey) * 0.5 - 2.5;
      sprays.push(`M${n(lx)} ${n(ly)}Q${n(mx)} ${n(my)} ${n(ex)} ${n(ey)}Q${n(mx)} ${n(my + 2.4)} ${n(lx)} ${n(ly)}Z`);
    }
  }
  return { stems, leaves: sprays.join("") };
}

const BAMBOO = buildBambooClump();

/** Low roadside hedgerows and scrub that ground the treeline along the highway. */
const SHRUB_PATH = buildFoliageCanopy([
  [26, 46, 26, 18, 9],
  [58, 40, 32, 22, 10],
  [92, 45, 28, 18, 9],
  [124, 48, 22, 14, 8],
]);

function CoconutPalm({ x, h, v = 0, flip = false }: { x: string; h: number; v?: number; flip?: boolean }) {
  const data = COCONUT_VARIANTS[v % COCONUT_VARIANTS.length];
  return (
    <svg
      viewBox={data.vb}
      className="absolute bottom-0 w-auto overflow-visible"
      style={{ left: x, height: `calc(var(--u) * ${h})`, transform: flip ? "scaleX(-1)" : undefined }}
      fill="currentColor"
      aria-hidden
    >
      <path d={data.trunk} />
      {data.coconuts.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} />
      ))}
      <path d={data.frondsPath} />
    </svg>
  );
}

function PalmyraPalm({ x, h, v = 0 }: { x: string; h: number; v?: number }) {
  const data = PALMYRA_VARIANTS[v % PALMYRA_VARIANTS.length];
  return (
    <svg
      viewBox="0 0 140 320"
      className="absolute bottom-0 w-auto overflow-visible"
      style={{ left: x, height: `calc(var(--u) * ${h})` }}
      fill="currentColor"
      aria-hidden
    >
      <path d={data.trunk} />
      <path d={data.crown} />
    </svg>
  );
}

function CanopyTree({ x, h, v = 0, flip = false }: { x: string; h: number; v?: number; flip?: boolean }) {
  const data = CANOPY_VARIANTS[v % CANOPY_VARIANTS.length];
  return (
    <svg
      viewBox={data.vb}
      className="absolute bottom-0 w-auto overflow-visible"
      style={{ left: x, height: `calc(var(--u) * ${h})`, transform: flip ? "scaleX(-1)" : undefined }}
      fill="currentColor"
      aria-hidden
    >
      <path d={data.trunk} />
      <path d={data.canopy} />
    </svg>
  );
}

function BambooClump({ x, h, flip = false }: { x: string; h: number; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 140 200"
      className="absolute bottom-0 w-auto overflow-visible"
      style={{ left: x, height: `calc(var(--u) * ${h})`, transform: flip ? "scaleX(-1)" : undefined }}
      fill="currentColor"
      aria-hidden
    >
      <path d={BAMBOO.stems} />
      <path d={BAMBOO.leaves} />
    </svg>
  );
}

function ShrubBank({ x, h, flip = false }: { x: string; h: number; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 150 56"
      className="absolute bottom-0 w-auto overflow-visible"
      style={{ left: x, height: `calc(var(--u) * ${h})`, transform: flip ? "scaleX(-1)" : undefined }}
      fill="currentColor"
      aria-hidden
    >
      <path d={SHRUB_PATH} />
    </svg>
  );
}

/**
 * Dense, layered West Bengal countryside treeline following the Howrah Bridge:
 * a soft distant grove ridge behind mid-ground palms, banyans, mango trees,
 * bamboo clumps, and highway hedgerows.
 */
export function CountrysideTrees() {
  return (
    <>
      {/* Distant horizon layer: softer silhouette depth */}
      <div className="absolute inset-x-0 bottom-0 opacity-[0.13]">
        <ShrubBank x="2vw" h={68} />
        <PalmyraPalm x="6vw" h={290} v={0} />
        <CanopyTree x="11vw" h={185} v={1} />
        <CoconutPalm x="21vw" h={255} v={1} flip />
        <ShrubBank x="24vw" h={60} flip />
        <PalmyraPalm x="32vw" h={310} v={1} />
        <CoconutPalm x="37vw" h={240} v={0} />
        <CanopyTree x="45vw" h={195} v={0} flip />
        <ShrubBank x="54vw" h={72} />
        <PalmyraPalm x="60vw" h={295} v={0} />
        <BambooClump x="66vw" h={210} flip />
        <CoconutPalm x="75vw" h={265} v={2} />
        <CanopyTree x="82vw" h={190} v={1} flip />
        <ShrubBank x="92vw" h={64} />
        <PalmyraPalm x="97vw" h={315} v={1} />
        <CoconutPalm x="103vw" h={245} v={0} flip />
        <CanopyTree x="112vw" h={205} v={0} />
        <PalmyraPalm x="123vw" h={295} v={0} />
        <BambooClump x="129vw" h={220} />
        <ShrubBank x="135vw" h={66} flip />
        <CanopyTree x="142vw" h={195} v={1} />
        <PalmyraPalm x="153vw" h={305} v={1} />
        <CoconutPalm x="159vw" h={250} v={2} flip />
      </div>

      {/* Mid-ground highway groves: denser, crisp foreground silhouettes */}
      <div className="absolute inset-x-0 bottom-0 opacity-[0.24]">
        {/* Edge of town leaving Howrah: banyan + coconut pair + hedgerow */}
        <CanopyTree x="0vw" h={215} v={0} />
        <ShrubBank x="11vw" h={58} />
        <CoconutPalm x="15vw" h={285} v={0} />
        <CoconutPalm x="19vw" h={235} v={2} flip />

        {/* Dankuni–Singur rural cluster: bamboo grove, mango canopy & palmyra */}
        <BambooClump x="28vw" h={230} />
        <CanopyTree x="35vw" h={190} v={1} flip />
        <ShrubBank x="42vw" h={62} flip />
        <PalmyraPalm x="48vw" h={325} v={0} />
        <CoconutPalm x="52vw" h={255} v={1} />

        {/* Open paddy stretch with clustered coconut palms & hedgerow */}
        <CoconutPalm x="61vw" h={275} v={2} />
        <CoconutPalm x="65vw" h={215} v={0} flip />
        <ShrubBank x="69vw" h={52} />
        <CanopyTree x="74vw" h={225} v={0} flip />
        <BambooClump x="86vw" h={210} flip />

        {/* Saktigarh roadside grove */}
        <PalmyraPalm x="93vw" h={310} v={1} />
        <CoconutPalm x="96vw" h={260} v={0} />
        <CoconutPalm x="100vw" h={295} v={1} flip />
        <ShrubBank x="104vw" h={64} />
        <CanopyTree x="109vw" h={200} v={1} />

        {/* Approaching Burdwan */}
        <BambooClump x="120vw" h={235} />
        <CoconutPalm x="126vw" h={275} v={2} flip />
        <PalmyraPalm x="131vw" h={320} v={0} />
        <CanopyTree x="136vw" h={220} v={0} />
        <ShrubBank x="147vw" h={58} flip />
        <CoconutPalm x="151vw" h={260} v={1} />
        <CoconutPalm x="156vw" h={215} v={0} flip />
      </div>
    </>
  );
}
