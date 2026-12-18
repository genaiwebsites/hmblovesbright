import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { route } from "../content";
import { asset } from "../lib/media";
import { HmbMark } from "./HmbMark";
import { Logo } from "./Logo";

/** n units of a scene that is always 900 units tall. */
const u = (n: number) => `calc(var(--u) * ${n})`;
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

// Boards sit one screen in, then one gap apart.
const X0 = "calc(100vw + var(--u) * 40)";
const at = (i: number) => `calc(${X0} + ${i} * var(--gap))`;
const GROUND = 150;

/** Kolkata's yellow cab, with a delivery of pipes tied to the roof. */
function Taxi({ wheel }: { wheel: (el: SVGGElement | null, i: number) => void }) {
  return (
    <svg viewBox="0 0 320 150" className="size-full overflow-visible" aria-hidden>
      <g stroke="#121110" strokeWidth="3" strokeLinejoin="round">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={62 - i * 6} y={22 - i * 9} width={208 + i * 4} height="9" fill={["#b9bec4", "#d9dde1", "#eef0f2"][i]} />
          </g>
        ))}
        <path d="M108 8v26M216 8v26" strokeWidth="4" stroke="#ef6c1f" />
        <path d="M14 112c-5-18 0-34 26-38l44-7c14-22 30-32 60-32h36c28 0 42 12 56 32l34 5c24 4 34 16 32 40z" fill="#fbe80f" />
        <path d="M100 68c10-15 22-22 42-22h8v22zM160 46h20c18 0 30 8 40 22h-60z" fill="#fff" />
        <path d="M14 94h288" stroke="#2c3b95" strokeWidth="9" />
        <path d="M155 46v66M96 70v42M226 70v42" fill="none" strokeWidth="2" />
        <path d="M6 112h304" strokeWidth="6" strokeLinecap="round" />
      </g>
      <circle cx="294" cy="84" r="6" fill="#fff6d6" stroke="#121110" strokeWidth="2.5" />
      <rect x="10" y="80" width="7" height="10" rx="2" fill="#ed2323" />
      {[70, 252].map((x, i) => (
        <g key={x} transform={`translate(${x} 116)`}>
          <g ref={(el) => wheel(el, i)}>
            <circle r="23" fill="#121110" />
            <circle r="11" fill="#f4f2ec" />
            <path d="M-11 0h22M0-11v22" stroke="#121110" strokeWidth="3" />
          </g>
        </g>
      ))}
    </svg>
  );
}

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

/** Howrah Bridge, drawn as a flat silhouette. */
const Bridge = () => (
  <svg viewBox="0 0 1000 330" className="size-full overflow-visible" fill="none" stroke="currentColor" aria-hidden>
    <path d="M0 250C110 235 190 150 235 20h22c40 120 130 160 243 160s203-40 243-160h22c45 130 125 215 235 230" strokeWidth="11" />
    <path d="M0 262h1000" strokeWidth="13" />
    <path d="M235 20v310M257 20v310M743 20v310M765 20v310" strokeWidth="8" />
    <path d="M60 244v18M110 226v36M160 190v72M200 130v132M300 112v150M350 148v114M400 168v94M450 178v84M500 180v82M550 178v84M600 168v94M650 148v114M700 112v150M800 130v132M840 190v72M890 226v36M940 244v18M110 226l50 36M160 190l40 72M200 130l35 132M300 112l-43 150M350 148l-50 114M400 168l-50 94M600 168l50 94M650 148l50 114M700 112l43 150M800 130l-35 132M840 190l-40 72M890 226l-50 36" strokeWidth="4" />
  </svg>
);

const Palm = ({ x, h }: { x: string; h: number }) => (
  <svg viewBox="0 0 120 220" className="absolute bottom-0 w-auto overflow-visible" style={{ left: x, height: u(h) }} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden>
    <path d="M58 220c4-60-2-110 4-160" strokeWidth="8" />
    <path d="M62 60C40 34 18 36 4 56M62 60C50 22 28 8 8 14M62 60c0-36 12-52 34-56M62 60c16-24 38-26 54-8M62 60c22-6 40 6 48 28M62 60C44 56 26 68 18 92" strokeWidth="9" />
  </svg>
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
          "--cab": "min(calc(var(--u) * 290), 50vw)",
        })}
      >
        <motion.div aria-hidden className="absolute inset-0 will-change-transform motion-reduce:!bg-hmb" style={{ backgroundColor: sky }} />
        <motion.span aria-hidden className="absolute right-[12vw] will-change-transform top-[34svh] rounded-full md:top-[14svh] bg-red motion-reduce:hidden" style={{ width: u(150), height: u(150), y: sunY }} />
        <motion.div aria-hidden className="road-stars absolute inset-0 will-change-[opacity] motion-reduce:hidden" style={{ opacity: stars }} />

        {/* Far away: the bridge, then coconut palms all the way to Burdwan. */}
        <motion.div aria-hidden className="absolute left-0 w-[260vw] text-ink/20 will-change-transform motion-reduce:!transform-none motion-reduce:will-change-auto" style={{ bottom: u(GROUND), height: u(400), x: far }}>
          <div className="absolute bottom-0 left-[16vw]" style={{ width: u(1060), height: u(350) }}>
            <Bridge />
          </div>
          {[112, 119, 131, 150, 156, 171, 188, 194, 209, 228, 236, 249].map((v, i) => (
            <Palm key={v} x={`${v}vw`} h={170 + ((i * 47) % 110)} />
          ))}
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
          <motion.span className="absolute left-[92%] top-[34%] h-[70%] w-[150%] bg-[linear-gradient(90deg,rgb(255_244_200/0.75),transparent)] [clip-path:polygon(0_30%,100%_0,100%_100%,0_45%)]" style={{ opacity: headlights }} />
          <Taxi wheel={(el, i) => (wheels.current[i] = el)} />
        </div>
      </div>
    </section>
  );
}
