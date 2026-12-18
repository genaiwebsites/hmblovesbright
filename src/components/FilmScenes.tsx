import { asset } from "../lib/media";

// Five storyboard frames, 960 x 540. They read as stills (the strip under the TV
// uses them that way) and come alive through the .fs-* animations in styles.css.

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
const INK = "#121110";
const BLUE = "#2c3b95";
const YELLOW = "#fbe80f";
const ORANGE = "#ef6c1f";
const RED = "#ff1616";

/** A crowd figure standing (or sitting) at x, with its feet on y. */
const Peep = ({ n, x, y, h, flip }: { n: string; x: number; y: number; h: number; flip?: boolean }) => (
  <image
    href={asset(`peeps/${n}.webp`)}
    x={-h / 2}
    y={-h}
    width={h}
    height={h}
    preserveAspectRatio="xMidYMax meet"
    transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}
  />
);

const drops = Array.from({ length: 46 }, (_, i) => [((i * 197) % 1010) - 20, (i * 131) % 540, (i * 37) % 90] as const);
const Rain = ({ opacity = 0.5 }) => (
  <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity={opacity}>
    {drops.map(([x, y, t], i) => (
      <path key={i} className="fs-rain" d={`M${x} ${y}l-9 30`} style={d(-t / 100)} />
    ))}
  </g>
);

const Bucket = ({ x, y, s = 1, c = BLUE }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="4" strokeLinejoin="round">
    <path d="M-30 -44C-28 -84 28 -84 30 -44" fill="none" />
    <path d="M-32 -46h64l-8 46h-48z" fill={c} />
    <ellipse cx="0" cy="-46" rx="32" ry="8" fill="#bfe3ff" />
  </g>
);

const RedRoof = ({ d: path }: { d: string }) => <path d={path} fill={RED} stroke={INK} strokeWidth="6" strokeLinejoin="round" />;

function House({ x, w, h, red }: { x: number; w: number; h: number; red?: boolean }) {
  const win = red ? INK : YELLOW;
  return (
    <g transform={`translate(${x} 452)`} stroke={INK} strokeWidth="5" strokeLinejoin="round">
      <rect y={-h} width={w} height={h} fill={red ? "#f4f2ec" : "#3d4db0"} />
      {[0.14, 0.6].map((at) => (
        <rect key={at} x={w * at} y={-h * 0.78} width={w * 0.26} height={w * 0.26} fill={win} className={red ? undefined : "fs-flicker"} style={d(x * at * 0.01)} />
      ))}
      <rect x={w * 0.38} y={-h * 0.36} width={w * 0.24} height={h * 0.36} fill={red ? BLUE : INK} />
      {red ? (
        <RedRoof d={`M${-w * 0.12} ${-h}L${w / 2} ${-h - w * 0.42}L${w * 1.12} ${-h}z`} />
      ) : (
        <path d={`M${-w * 0.08} ${-h}L${w * 0.45} ${-h - w * 0.24}L${w * 1.08} ${-h}z`} fill="#26327f" />
      )}
    </g>
  );
}

const Baarish = () => (
  <>
    <rect width="960" height="540" fill="#1d2766" />
    <rect className="fs-flash" width="960" height="540" fill="#cfd8ff" opacity="0" />
    <circle cx="820" cy="90" r="38" fill="#f4f2ec" opacity="0.85" />
    <path d="M760 112c10-30 50-30 60-8 26-14 60 0 56 26H742c-4-12 6-20 18-18z" fill="#3d4db0" />
    <House x={30} w={150} h={170} />
    <House x={215} w={140} h={215} />
    <House x={400} w={180} h={185} red />
    <House x={632} w={140} h={205} />
    <House x={806} w={150} h={165} />
    <rect y="450" width="960" height="90" fill={INK} />
    <Rain />
  </>
);

const Buckets = () => (
  <>
    <rect width="960" height="540" fill={YELLOW} />
    <path d="M0 0h960v62l-70 10-90-8-120 12-150-10-160 10-140-12-120 8L0 60z" fill="#e0cf00" />
    <path d="M200 62l14 26-10 18M470 70l-12 24 12 20M742 70l10 20-8 18" fill="none" stroke={INK} strokeWidth="4" />
    <rect y="456" width="960" height="84" fill={ORANGE} />
    <g fill="#4aa3e8" stroke={INK} strokeWidth="3">
      {[204, 470, 744].map((x, i) =>
        [0, 1, 2].map((n) => (
          <path key={`${x}${n}`} className="fs-drip" d={`M${x} ${120 + n * 92}c12 18 12 26 0 28-12-2-12-10 0-28z`} style={d(-i * 0.23 - n * 0.3)} />
        ))
      )}
    </g>
    <Bucket x={204} y={500} s={1.15} />
    <Bucket x={470} y={510} s={1.25} c={RED} />
    <Bucket x={744} y={500} s={1.15} />
    <g className="fs-runA">
      <Peep n="standing-06" x={330} y={492} h={300} />
      <Bucket x={392} y={390} s={0.8} c="#fff" />
    </g>
    <g className="fs-runB">
      <Peep n="standing-08" x={620} y={500} h={310} flip />
      <Bucket x={556} y={392} s={0.8} c="#fff" />
    </g>
    <g className="fs-runA">
      <Peep n="standing-07" x={84} y={500} h={300} />
    </g>
  </>
);

// The big roof runs from (92, 244) up to the ridge at (480, 44) and back down.
const roofY = (x: number) => 44 + Math.abs(x - 480) * 0.515;

const Kharaate = () => (
  <>
    <rect width="960" height="540" fill="#1d2766" />
    <Rain opacity={0.4} />
    <rect x="150" y="236" width="660" height="250" fill="#f4f2ec" stroke={INK} strokeWidth="7" />
    <rect x="198" y="270" width="104" height="96" fill="#1d2766" stroke={INK} strokeWidth="5" />
    <path d="M250 270v96M198 318h104" stroke={INK} strokeWidth="5" />
    <RedRoof d="M92 244L480 44L868 244z" />
    <g stroke={INK} strokeWidth="3" opacity="0.35">
      {[170, 248, 326, 404, 480, 556, 634, 712, 790].map((x) => (
        <path key={x} d={`M480 52L${x} 240`} />
      ))}
    </g>
    <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
      {[200, 300, 400, 560, 660, 760].map((x, i) => (
        <path key={x} className="fs-splash" d={`M${x - 10} ${roofY(x) - 12}l-8-14M${x + 8} ${roofY(x) - 12}l8-14`} style={d(-i * 0.17)} />
      ))}
    </g>
    {/* Somebody flat on their back under an HMB-blue blanket. */}
    <g stroke={INK} strokeWidth="6" strokeLinejoin="round">
      <path d="M330 476V366M760 476V410" strokeWidth="14" strokeLinecap="round" />
      <rect x="336" y="430" width="424" height="30" fill={ORANGE} />
      <path d="M350 430c-6-34 10-44 52-44s56 14 52 44z" fill="#fff" />
    </g>
    <g transform="translate(372 412) rotate(-90)">
      <svg x="-40" y="-12" width="110" height="84" viewBox="0 0 110 84">
        <image href={asset("peeps/standing-17.webp")} x="-195" y="2" width="500" height="460" preserveAspectRatio="xMidYMin meet" />
      </svg>
    </g>
    <path className="fs-breathe" d="M436 432c-4-56 40-74 108-72 70 0 80 24 128 22 44-2 66 10 70 50z" fill={BLUE} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <g className="display" fontWeight="900" fill={INK}>
      {[0, 1, 2].map((i) => (
        <text key={i} className="fs-z" x={440 + i * 40} y={344 - i * 26} fontSize={34 + i * 14} style={d(-i * 0.8)}>
          Z
        </text>
      ))}
    </g>
  </>
);

const Umbrella = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="5" strokeLinejoin="round">
    <path d="M0 0v130" fill="none" strokeWidth="6" />
    <path d="M-84 6C-74-62 74-62 84 6 66-8 46-8 28 4 12-8-12-8-28 4-46-8-66-8-84 6z" fill={c} />
  </g>
);

const DingDong = () => (
  <>
    <rect width="960" height="540" fill={ORANGE} />
    <circle cx="150" cy="118" r="54" fill={YELLOW} />
    <rect y="470" width="960" height="70" fill={INK} />
    <rect x="600" y="196" width="330" height="276" fill="#f4f2ec" stroke={INK} strokeWidth="7" />
    <RedRoof d="M552 204L766 70L980 204z" />
    <rect x="668" y="262" width="134" height="210" fill={YELLOW} stroke={INK} strokeWidth="7" />
    <path d="M668 262l-52 22v196l52-10z" fill={BLUE} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <Peep n="standing-00" x={736} y={472} h={196} flip />
    <g className="fs-hop">
      <Peep n="standing-14" x={520} y={476} h={226} />
    </g>
    <Peep n="standing-27" x={400} y={482} h={244} />
    <Peep n="standing-21" x={274} y={484} h={240} />
    <Peep n="standing-12" x={146} y={484} h={240} />
    <Umbrella x={428} y={224} c={BLUE} />
    <Umbrella x={176} y={226} c="#fff" />
    <Bucket x={336} y={500} s={0.8} c="#fff" />
    <Bucket x={210} y={504} s={0.8} c={RED} />
    <path className="fs-ring" d="M584 300c-8 8-8 22 0 30M570 290c-14 14-14 36 0 50" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
  </>
);

const Packshot = () => (
  <>
    <rect width="960" height="540" fill={YELLOW} />
    <image className="fs-push" href={asset("hmb/board-chhat-hand.webp")} width="960" height="540" preserveAspectRatio="xMidYMid slice" />
  </>
);

export const SCENES = [Baarish, Buckets, Kharaate, DingDong, Packshot];
// What each scene throws on the living room wall.
export const GLOW = ["#5a6ee0", "#fbe80f", "#8ea0ff", "#ef6c1f", "#fbe80f"];
