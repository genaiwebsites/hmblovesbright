import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { route } from "../content";
import { asset } from "../lib/media";
import { HmbMark } from "./HmbMark";
import { HOWRAH_RATIO, HowrahBridge } from "./HowrahBridge";
import { KolkataTaxi } from "./KolkataTaxi";
import { Logo } from "./Logo";
import { CountrysideTrees } from "./RoadTrees";

/** n units of a scene that is always 900 units tall. */
const u = (n: number) => `calc(var(--u) * ${n})`;
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

// Boards sit one screen in, then one gap apart.
const X0 = "calc(100vw + var(--u) * 40)";
const at = (i: number) => `calc(${X0} + ${i} * var(--gap))`;
const GROUND = 150;

function Board({ r, i, lamps }: { r: (typeof route)[number]; i: number; lamps: boolean }) {
  return (
    <div className="absolute" style={{ left: at(i), bottom: u(GROUND), width: "var(--bw)" }}>
      <div className="relative flex h-[calc(var(--u)*36)] justify-around" aria-hidden>
        {[0, 1, 2, 3].map((n) => (
          <svg key={n} viewBox="0 0 40 44" className="h-full overflow-visible" fill="none">
            <path d="M20 44V18c0-6 4-10 10-10" stroke="#121110" strokeWidth="3" strokeLinecap="round" />
            <path d="M24 2h14l3 9H21z" fill="#121110" />
            <rect
              x="21.5"
              y="10"
              width="19"
              height="3"
              rx="1.5"
              style={{ transition: `fill 80ms ${n * 110}ms, filter 80ms ${n * 110}ms`, fill: lamps ? "#fff0c4" : "#55514b", filter: lamps ? "drop-shadow(0 3px 7px #ffd98a)" : "none" }}
            />
          </svg>
        ))}
      </div>
      <div className="relative bg-ink p-[1.4%] shadow-[0_30px_50px_-30px_rgb(0_0_0/0.6)]">
        <div className="relative aspect-[16/9] overflow-hidden">
          <img src={asset(`hmb/board-${r.ad}.webp`)} alt={`Billboard at ${r.place}`} loading="lazy" width={1360} height={765} className="size-full" />
          <div
            aria-hidden
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: lamps ? 1 : 0, background: [12, 38, 62, 88].map((x) => `radial-gradient(40% 70% at ${x}% -10%, rgb(255 236 190 / 0.55), transparent 70%)`).join(",") }}
          />
        </div>
        <span className="absolute left-1/2 top-full flex -translate-x-1/2 -translate-y-1/2 items-center rounded-[3px] bg-ink px-2.5 py-1">
          <Logo className="h-[10px] w-auto text-white" />
        </span>
      </div>
      <div className="relative" style={{ height: "var(--post)" }}>
        {[16, 84].map((x) => (
          <span key={x} aria-hidden className="absolute inset-y-0 bg-ink" style={{ left: `${x}%`, width: u(16), marginLeft: u(-8) }} />
        ))}
        <div className="absolute inset-x-[19%] top-[calc(var(--u)*20)] rounded-[6px] border-2 border-ink bg-paper-3 px-[calc(var(--u)*18)] py-[calc(var(--u)*11)] text-center text-ink">
          <h3 className="display font-[900] leading-none tracking-[-0.02em]" style={{ fontSize: `max(1.15rem, ${u(34)})` }}>{r.place}</h3>
          <p className="mt-1 leading-tight" style={{ fontSize: `max(0.8rem, ${u(18)})` }}>{r.note}</p>
        </div>
        {r.peeps.map((p, n) => (
          <img key={p} src={asset(`peeps/${p}.webp`)} alt="" loading="lazy" className="absolute bottom-0 w-auto max-w-none" style={{ height: u(176), left: n === 0 ? "-13%" : `${84 + n * 8}%`, transform: n ? "scaleX(-1)" : undefined }} />
        ))}
      </div>
    </div>
  );
}

const Milestone = ({ km }: { km: number }) => (
  <div className="relative flex flex-col items-center overflow-hidden rounded-t-full border-[3px] border-ink bg-white text-ink" style={{ width: u(84), height: u(112) }}>
    <span className="block w-full bg-hmb" style={{ height: "42%" }} />
    <span className="mt-[8%] font-semibold leading-none" style={{ fontSize: u(17) }}>Burdwan</span>
    <span className="display font-[900] leading-none" style={{ fontSize: u(30) }}>{km}</span>
  </div>
);

const Plant = () => (
  <svg viewBox="0 0 900 420" className="size-full overflow-visible" aria-hidden>
    <g fill="#121110">
      <path d="M90 420V70h44v350zM170 420V20h44v400zM250 420V230l90-60v60l90-60v60l90-60v60l90-60v250zM610 420V120h250v300z" />
      <path d="M84 70h56v14H84zM164 20h56v14h-56z" />
    </g>
    <g fill="#ef6c1f">{[280, 370, 460, 550].map((x) => <rect key={x} x={x} y="290" width="34" height="46" />)}</g>
    <rect x="634" y="160" width="202" height="118" fill="#fbe80f" />
    {[112, 192].map((x, i) => (
      <g key={x} fill="#fff" opacity="0.28">
        {[0, 1, 2].map((n) => (
          <circle key={n} className="road-smoke" cx={x} cy={i ? 10 : 60} r="22" style={css({ "--d": `${n * 1.6 + i * 0.7}s` })} />
        ))}
      </g>
    ))}
  </svg>
);

/**
 * The drive from HMB's head office in Kolkata to its plant in Burdwan.
 * Scrolling drives the cab; a red dot of a sun goes down behind it, the sky
 * runs through HMB's own colours, and the billboard lamps take over.
 */
export function Road() {
  const section = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const wheels = useRef<(SVGGElement | null)[]>([]);
  const [span, setSpan] = useState(4000);
  const [night, setNight] = useState(false);

  useEffect(() => {
    const measure = () => setSpan((world.current?.scrollWidth ?? 0) - document.documentElement.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(world.current!);
    addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      removeEventListener("resize", measure);
    };
  }, []);

  const live = useInView(section);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(p, (v) => -v * span);
  const far = useTransform(p, (v) => -v * span * 0.3);
  const sky = useTransform(p, [0, 0.34, 0.5, 0.6, 0.68, 0.78, 1], ["#fbe80f", "#fbe80f", "#f6892f", "#ef6c1f", "#b23a6d", "#2c3b95", "#141b4d"]);
  const sunY = useTransform(p, [0, 0.66], ["0svh", "78svh"]);
  const stars = useTransform(p, [0.66, 0.82], [0, 1]);
  const headlights = useTransform(p, [0.58, 0.68], [0, 1]);

  useMotionValueEvent(p, "change", (v) => {
    setNight(v > 0.6);
    const turn = (v * span) / 0.42; // degrees, roughly one wheel circumference per turn
    wheels.current.forEach((w) => w?.setAttribute("transform", `rotate(${turn.toFixed(1)})`));
  });

  return (
    <section ref={section} id="road" className="relative motion-safe:h-[620vh]" aria-labelledby="road-title">
      <div
        data-live={live}
        data-night={night}
        className="road-stage relative h-[100svh] min-h-[520px] overflow-hidden motion-safe:sticky motion-safe:top-0 motion-reduce:overflow-x-auto"
        style={css({
          "--u": "calc(max(100svh, 520px) / 900)",
          "--bw": "min(calc(var(--u) * 740), 84vw)",
          "--gap": "calc(var(--bw) + var(--u) * 420)",
          "--post": "calc(var(--u) * 196 + max(0px, (740 * var(--u) - 84vw) * 0.45))",
          "--bridge": "min(calc(var(--u) * 1640), 250vw)",
          "--cab": "min(calc(var(--u) * 290), 50vw)",
        })}
      >
        <motion.div aria-hidden className="absolute inset-0 will-change-transform motion-reduce:!bg-hmb" style={{ backgroundColor: sky }} />
        <motion.span aria-hidden className="absolute right-[12vw] will-change-transform top-[34svh] rounded-full md:top-[14svh] bg-red motion-reduce:hidden" style={{ width: u(150), height: u(150), y: sunY }} />
        <motion.div aria-hidden className="road-stars absolute inset-0 will-change-[opacity] motion-reduce:hidden" style={{ opacity: stars }} />

        {/* Far away: the bridge, then coconut palms all the way to Burdwan. */}
        <motion.div aria-hidden className="absolute left-0 w-[260vw] text-ink will-change-transform motion-reduce:!transform-none motion-reduce:will-change-auto" style={{ bottom: u(GROUND), height: u(400), x: far }}>
          <div className="absolute bottom-0 left-[1vw] opacity-40" style={{ width: "var(--bridge)", aspectRatio: HOWRAH_RATIO }}>
            <HowrahBridge />
          </div>
          <div className="absolute inset-y-0" style={{ left: "calc(1vw + var(--bridge))" }}>
            <CountrysideTrees />
          </div>
        </motion.div>

        <motion.div ref={world} className="absolute inset-y-0 left-0 will-change-transform motion-reduce:!transform-none motion-reduce:will-change-auto" style={{ x, width: `calc(${X0} + 4 * var(--gap) + 100vw)` }}>
          <div aria-hidden className="absolute inset-x-0 bottom-0 bg-ink" style={{ height: u(GROUND) }} />
          <div aria-hidden className="absolute inset-x-0 bg-[repeating-linear-gradient(90deg,var(--color-hmb)_0_70px,transparent_70px_140px)]" style={{ bottom: u(46), height: u(7) }} />

          <div className="absolute left-0 top-0 w-screen text-ink">
            <div className="wrap pt-24 md:pt-[15svh]">
              <h2 id="road-title" className="display text-[clamp(2.8rem,min(7vw,12.5svh),7rem)] font-[900] leading-[0.88] tracking-[-0.04em]">
                Kolkata to Burdwan.
              </h2>
              <p className="mt-5 max-w-[34rem] text-lg leading-snug md:text-xl">
                From your head office to your plant, with HMB in sight the whole way. Keep scrolling, the meter is
                running.
              </p>
            </div>
          </div>

          {route.map((r, i) => (
            <div key={r.place}>
              <div className="absolute" style={{ left: `calc(${at(i)} - var(--u) * 250)`, bottom: u(GROUND) }}>
                <Milestone km={r.km} />
              </div>
              <Board r={r} i={i} lamps={night} />
            </div>
          ))}

          <div className="absolute top-0 h-full w-screen" style={{ left: at(4) }}>
            <div className="absolute bottom-0 right-[4vw]" style={{ bottom: u(GROUND), width: `min(${u(800)}, 92vw)`, aspectRatio: "900 / 420" }}>
              <Plant />
              <HmbMark name="group" className="absolute left-[72.3%] top-[43%] w-[18.6%] text-ink" />
            </div>
            <div className="wrap pt-24 text-paper motion-reduce:text-ink md:pt-[13svh]">
              <h3 className="display text-[clamp(2.4rem,min(5.4vw,10svh),5.25rem)] font-[900] leading-[0.9] tracking-[-0.035em]">Burdwan. Home.</h3>
              <p className="mt-4 max-w-[36rem] text-[1.0625rem] leading-snug opacity-90 md:text-lg">
                Bright owns billboards in prime locations across Eastern India, and plans sites wherever else you need
                to be seen. This route was drawn for the pitch. The real one starts with a map of your dealers.
              </p>
            </div>
          </div>
        </motion.div>

        <div aria-hidden className="road-cab absolute left-[7vw] motion-reduce:hidden" style={{ bottom: u(58), width: "var(--cab)", aspectRatio: "320 / 150" }}>
          <motion.span className="absolute left-[93.75%] top-[34%] h-[70%] w-[150%] bg-[linear-gradient(90deg,rgb(255_244_200/0.75),transparent)] [clip-path:polygon(0_25%,100%_0,100%_100%,0_38%)]" style={{ opacity: headlights }} />
          <KolkataTaxi wheel={(el, i) => (wheels.current[i] = el)} />
        </div>
      </div>
    </section>
  );
}
