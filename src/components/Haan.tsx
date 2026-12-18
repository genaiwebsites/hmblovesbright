import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, finePointer } from "../lib/media";
import { HmbMark } from "./HmbMark";
import { Logo } from "./Logo";

const noes = ["Sochna padega", "Pakka?", "Ek baar aur socho", "Chai pe baat karein?"];
const petals = ["#ef6c1f", "#ff1616", "#ffffff", "#2c3b95", "#ff9d2e"];
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Two fistfuls of petals thrown from the bottom corners, then a light fall from above. */
function throwPetals(cv: HTMLCanvasElement) {
  const ctx = cv.getContext("2d")!;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = cv.clientWidth;
  const H = cv.clientHeight;
  cv.width = W * dpr;
  cv.height = H * dpr;
  const r = (a: number, b: number) => a + Math.random() * (b - a);
  const n = W < 700 ? 130 : 260;
  const ps = Array.from({ length: n }, (_, i) => {
    const burst = i < n * 0.65;
    const l = i % 2 === 0;
    return {
      x: burst ? (l ? -10 : W + 10) : r(0, W),
      y: burst ? H * 0.86 : r(-H * 1.1, -20),
      vx: burst ? (l ? 1 : -1) * r(0.1, 0.95) * Math.max(500, W * 0.9) : r(-30, 30),
      vy: burst ? -r(0.45, 1) * Math.sqrt(H) * 44 : r(60, 150),
      s: r(6, 13),
      a: r(0, 6.3),
      va: r(-5, 5),
      f: r(0, 6.3),
      c: petals[i % petals.length],
    };
  });
  let last = performance.now();
  let raf = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let alive = false;
    for (const p of ps) {
      p.vx *= 1 - 1.3 * dt;
      p.vy = Math.min(p.vy + 900 * dt, 190);
      p.f += dt * 4;
      p.x += (p.vx + Math.sin(p.f) * 36) * dt;
      p.y += p.vy * dt;
      p.a += p.va * dt;
      if (p.y < H + 20) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.f)));
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.s, p.s * 0.62, 0, 0, 6.3);
      ctx.fill();
      ctx.restore();
    }
    if (alive) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, cv.width, cv.height);
  };
}

const Party = ({ peep, flip, children }: { peep: string; flip?: boolean; children: React.ReactNode }) => (
  <div className="flex w-[40%] flex-col items-center">
    <div className="mb-[10%] flex h-[clamp(2.4rem,4.4vw,3.6rem)] w-full items-center justify-center">{children}</div>
    <div className="aspect-square w-[62%] overflow-hidden">
      <img src={asset(`peeps/${peep}.webp`)} alt="" loading="lazy" className={`w-full ${flip ? "-scale-x-100" : ""}`} />
    </div>
  </div>
);

function BrightTimes({ yes }: { yes: boolean }) {
  return (
    <article
      className="times bg-paper-3 p-[5%] text-ink shadow-[0_40px_80px_-30px_rgb(18_17_16/0.6),0_2px_5px_rgb(18_17_16/0.2)]"
      aria-label="The Bright Times, a made-up newspaper"
    >
      <header className="border-b-[3px] border-double border-ink pb-2 text-center">
        <p className="text-[clamp(1.9rem,4.2vw,3.6rem)] font-bold leading-none tracking-[-0.03em]">The Bright Times</p>
        <p className="mt-2 flex justify-between text-[0.875rem]">
          <span>Kolkata</span>
          <span>{yes ? "Wedding special" : "Late city edition"}</span>
        </p>
      </header>
      <h3 className="whitespace-nowrap py-4 text-center text-[clamp(2rem,4vw,3.7rem)] font-bold leading-[0.95] tracking-[-0.035em]">
        {yes ? (
          "HMB loves Bright"
        ) : (
          <>
            HMB <span className="inline-block w-[2.3em] border-b-[0.08em] border-ink align-baseline" role="img" aria-label="blank" /> Bright
          </>
        )}
      </h3>
      <div className="relative flex items-end justify-center gap-[3%] overflow-hidden bg-hmb px-[4%] pt-[5%]">
        <Party peep="standing-00">
          <HmbMark name="group" className="h-full w-auto" />
        </Party>
        {yes && (
          <svg viewBox="0 0 32 30" className="haan-heart absolute left-1/2 top-[46%] w-[15%]" aria-hidden>
            <path d="M16 29C4 20 1 14 1 9a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 5-3 11-15 20z" fill="var(--color-red)" />
          </svg>
        )}
        <Party peep="standing-14" flip>
          <Logo className="h-[78%] w-auto" />
        </Party>
      </div>
      <p className="mt-4 columns-2 gap-5 text-[clamp(0.875rem,1.05vw,1rem)] leading-[1.4]">
        {yes
          ? "In a move that surprised nobody who had seen the front page, the highway or the nine o’clock ad break, two Kolkata families made it official. “HMB, meet Bright,” said a relative, still crying. Mithai has been ordered in tonnes."
          : "The whole paan shop is waiting for one word. The printing press is warm, the mithai shop is on standby and the headline has a gap in it. Story developing. Press Haan to print."}
      </p>
    </article>
  );
}

/** The question. One button says yes; the other one would rather not be pressed. */
export function Haan() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const [yes, setYes] = useState(false);
  const [no, setNo] = useState(0);
  const [dodge, setDodge] = useState({ x: 0, y: 0, n: 0 });

  const accept = () => setYes(true);
  const reset = () => {
    setYes(false);
    setNo(0);
    setDodge({ x: 0, y: 0, n: 0 });
  };
  useEffect(() => {
    if (!yes) return;
    dispatchEvent(new Event("bright:haan"));
    answer.current?.focus({ preventScroll: true });
    if (!still()) return throwPetals(canvas.current!);
  }, [yes]);

  // It slips away from a mouse four times, then gives up. Keyboards and thumbs always reach it.
  const spots = [
    [150, -70],
    [-40, 96],
    [190, 60],
    [0, 0],
  ];
  const slip = () => {
    if (!finePointer() || dodge.n >= spots.length || still()) return;
    setDodge((d) => ({ x: spots[d.n][0], y: spots[d.n][1], n: d.n + 1 }));
  };
  const refuse = () => (no >= noes.length - 1 ? accept() : setNo(no + 1));

  return (
    <section id="haan" className="relative overflow-hidden bg-hmb pb-32 pt-24 md:pb-44 md:pt-32" aria-labelledby="haan-title">
      <div className="wrap grid min-h-[70svh] items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          {!yes ? (
            <>
              <h2 id="haan-title" className="display text-[clamp(3.6rem,9.2vw,9.5rem)] font-[900] leading-[0.84] tracking-[-0.045em]">
                Rishta pakka?
              </h2>
              <p className="mt-6 max-w-[32rem] text-lg leading-snug md:text-xl">
                The front page, the highway and prime time, all from one family. You bring the steel. We will make sure nobody
                forgets whose it is.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={accept}
                  className="display rounded-full bg-red-ink px-[0.95em] pb-[0.42em] pt-[0.36em] text-[clamp(2.2rem,4vw,3.6rem)] font-[900] leading-none tracking-[-0.03em] text-white transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.07] active:scale-95"
                >
                  Haan
                </button>
                <motion.button
                  type="button"
                  onPointerEnter={slip}
                  onClick={refuse}
                  animate={{ x: dodge.x, y: dodge.y, rotate: dodge.n ? (dodge.n % 2 ? 7 : -5) : 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  className="relative z-10 rounded-full border-2 border-ink bg-hmb px-6 py-3.5 text-[1.0625rem] font-medium"
                >
                  {noes[no]}
                </motion.button>
              </div>
            </>
          ) : (
            <div ref={answer} tabIndex={-1} className="outline-none">
              <h2 id="haan-title" className="display text-[clamp(3.4rem,8.6vw,9rem)] font-[900] leading-[0.86] tracking-[-0.045em]">
                Mubarak ho, HMB.
              </h2>
              <p className="mt-6 max-w-[32rem] text-lg leading-snug md:text-xl">
                Screenshot this and send it to your Bright contact. We’ll bring the mithai and the first media plan.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-9 rounded-full border-2 border-ink px-6 py-3.5 text-[1.0625rem] font-medium transition-colors duration-300 hover:bg-ink hover:text-paper"
              >
                Say it again
              </button>
            </div>
          )}
        </div>
        <div className="relative mx-auto w-[min(88vw,560px)] lg:col-span-5 lg:col-start-8 lg:w-full">
          <div className="rotate-[2.5deg]" aria-hidden={yes}>
            <BrightTimes yes={false} />
          </div>
          <AnimatePresence>
            {yes && (
              <motion.div
                className="absolute inset-x-0 top-0"
                initial={{ scale: 0.03, rotate: -1080, opacity: 0 }}
                animate={{ scale: 1, rotate: -2.5, opacity: 1 }}
                exit={{ opacity: 0, y: 60, transition: { duration: 0.3 } }}
                transition={{ duration: 1.1, ease: [0.2, 0.75, 0.25, 1], opacity: { duration: 0.15 } }}
              >
                <BrightTimes yes />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-10 size-full" />
    </section>
  );
}
