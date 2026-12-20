import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { HMB } from "./hmb-marks";
import { DOT, LETTERS } from "./logo-path";
import { circle, outline, travel, type Shape } from "../lib/shape";

const ease = [0.16, 1, 0.3, 1] as const;
const order = ["chhat", "stainless", "grillguard", "igrill"] as const;
const scale = { chhat: 0.66, stainless: 0.94, grillguard: 1, igrill: 0.76 };

const captions = [
  "A touch of red. In every logo.",
  "On Chhat, it is the roof.",
  "On Stainless, it is the A.",
  "On GrillGuard, it is the shield.",
  "On iGrill, it dots the i.",
  "At Bright, we notice too.\nThe small details others miss are what build brands.",
];
const HOPS = order.length + 1;

type Placed = { x: number; y: number; s: number };

/** Where everything sits for a stage of W x H pixels. */
function place(W: number, H: number) {
  const small = W < 900;
  const pad = Math.max(16, Math.min(56, W * 0.036)) + Math.max(0, (W - 1520) / 2);
  const inner = W - pad * 2;
  const cell = small ? Math.min(inner * 0.43, H * 0.24) : Math.min(inner * 0.27, H * 0.46);
  const cols = small ? [pad + inner * 0.24, pad + inner * 0.76] : [pad + inner * 0.575, pad + inner * 0.868];
  const rows = small ? [H * 0.49, H * 0.67] : [H * 0.34, H * 0.69];
  const marks = order.map((k, i): Placed => {
    const m = HMB[k];
    const s = (cell * scale[k]) / m.w;
    return { x: cols[i % 2] - (m.w * s) / 2, y: rows[i >> 1] - (m.h * s) / 2, s };
  });
  const bw = small ? Math.min(inner * 0.5, 240) : Math.min(inner * 0.28, 430);
  const bs = bw / 2315;
  const bright: Placed = { x: pad - 455 * bs, y: (small ? H * 0.9 : H * 0.84) - 616 * bs, s: bs };
  const r = DOT.r * bs;
  const home = circle(bright.x + DOT.cx * bs, bright.y + DOT.cy * bs, r);
  const stops: Shape[] = [home, ...order.map((k, i) => outline(HMB[k].red, marks[i].s, marks[i].x, marks[i].y)), home];
  return { marks, bright, stops, r: Math.max(r, 9), lift: H * 0.12 };
}

/**
 * Every HMB logo carries exactly one red accent, and so does Bright's. As the
 * page scrolls, Bright's full stop leaves home, becomes each of HMB's accents
 * in turn (switching that logo on) and comes back.
 */
export function RedMark() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ball = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ W: 1440, H: 900 });
  // The resting state is the finished picture, which is also what shows without JS or motion.
  const [stop, setStop] = useState(HOPS);
  const [left, setLeft] = useState(false);
  const geo = useMemo(() => place(size.W, size.H), [size]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  const draw = (p: number) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = Math.max(0, Math.min(HOPS, ((p - 0.05) / 0.85) * HOPS));
    const i = Math.min(HOPS - 1, Math.floor(t));
    const f = t >= HOPS ? 1 : Math.max(0, Math.min(1, (t - i - 0.3) / 0.62));
    const e = f < 0.5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
    ball.current?.setAttribute("d", travel(geo.stops[i], geo.stops[i + 1], e, geo.r, geo.lift));
    setStop(f > 0.94 ? i + 1 : i);
    setLeft(t > 0.3 && !(i === HOPS - 1 && f > 0.94));
  };

  useEffect(() => {
    const el = stage.current!;
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => draw(scrollYProgress.get()), [geo]);
  useMotionValueEvent(scrollYProgress, "change", draw);

  return (
    <section ref={section} id="red" className="relative bg-paper motion-safe:h-[460vh]" aria-labelledby="red-title">
      <div ref={stage} className="relative h-[100svh] min-h-[560px] overflow-hidden motion-safe:sticky motion-safe:top-0">
        <div className="wrap relative z-10 pt-24 md:pt-[17svh]">
          <div className="min-[900px]:max-w-[44%]">
            <h2 id="red-title" className="display text-[clamp(2.4rem,min(5.2vw,9.5svh),5.25rem)] font-[900] leading-[0.92] tracking-[-0.035em]">
              Someone at HMB made a very deliberate choice.
            </h2>
            <div className="relative mt-5 min-h-[4.5rem] text-[clamp(1.2rem,2vw,1.75rem)] leading-tight text-ink-2 md:mt-7" aria-hidden>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={stop}
                  className="max-w-[34ch] whitespace-pre-line"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease } }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                >
                  {captions[stop]}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="sr-only">{captions.slice(1).join(" ")}</p>
          </div>
        </div>

        <svg className="absolute inset-0 size-full" viewBox={`0 0 ${size.W} ${size.H}`} aria-hidden fillRule="evenodd">
          {order.map((k, i) => {
            const m = HMB[k];
            const g = geo.marks[i];
            const on = stop > i;
            const sh = geo.stops[i + 1];
            const t = "transition-[fill,opacity] duration-500";
            return (
              <g key={k}>
                <g transform={`translate(${g.x} ${g.y}) scale(${g.s})`}>
                  <path d={m.k} className={t} fill={on ? "var(--color-ink)" : "#cfcabf"} />
                  <path d={m.b} className={t} fill={on ? "var(--color-hmb-blue)" : "#cfcabf"} />
                  {m.r && <path d={m.r} className={t} fill={on ? "var(--color-red)" : "#cfcabf"} />}
                  <polygon points={m.red.map((p) => p.join()).join(" ")} fill="var(--color-red)" opacity={on ? 1 : 0} />
                </g>
                {on && (
                  <motion.circle
                    cx={sh.cx}
                    cy={sh.cy}
                    fill="none"
                    stroke="var(--color-red)"
                    initial={{ r: geo.r, strokeWidth: 5, opacity: stop === i + 1 ? 0.9 : 0 }}
                    animate={{ r: geo.r * 7, strokeWidth: 0, opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                  />
                )}
              </g>
            );
          })}
          <g transform={`translate(${geo.bright.x} ${geo.bright.y}) scale(${geo.bright.s})`} fill="var(--color-ink)">
            {LETTERS.map((l) => (
              <path key={l.ch} d={l.d} />
            ))}
            <circle cx={DOT.cx} cy={DOT.cy} r={DOT.r} fill="none" stroke="var(--color-ink-3)" strokeWidth="10" strokeDasharray="34 30" opacity={left ? 1 : 0} />
            <circle cx={DOT.cx} cy={DOT.cy} r={DOT.r} fill="var(--color-red)" opacity={left ? 0 : 1} />
          </g>
          <path ref={ball} fill="var(--color-red)" opacity={left ? 1 : 0} />
        </svg>
      </div>
    </section>
  );
}
