import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { asset, finePointer } from "../lib/media";
import { HoardingPreview, TvPreview } from "./ManifestoPreviews";

type Group = "print" | "ooh" | "screen";
type W = { w: string; g?: Group; after?: string };

const plain = (s: string): W[] => s.split(" ").map((w) => ({ w }));
const phrase = (s: string, g: Group, after?: string): W[] =>
  s.split(" ").map((w, i, a) => ({ w, g, after: i === a.length - 1 ? after : undefined }));

const words: W[] = [
  ...plain("Today, the fabricator picks the steel. We want the family to ask for HMB by name, because they met you"),
  ...phrase("on the front page", "print", ","),
  ...phrase("on the highway", "ooh"),
  { w: "and" },
  ...phrase("on TV", "screen", "."),
  ...plain("One team thinks it, makes it and buys the space."),
];
const spoken = words.map((w) => w.w + (w.after ?? "")).join(" ");

const previews: Record<Group, { src: string; width: number }> = {
  print: { src: "hmb/page-grillguard.webp", width: 200 },
  ooh: { src: "hmb/board-chhat-giant.webp", width: 276 },
  screen: { src: "hmb/board-stainless.webp", width: 280 },
};

function Word({ t, i, n, p }: { t: W; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1.6) / n], [0.12, 1]);
  return <motion.span style={{ opacity }}>{t.w}</motion.span>;
}

/**
 * The statement reads as plain, full-width type that fills in as you scroll.
 * The three places it names are live: point at one and the ad appears.
 */
export function Manifesto() {
  const box = useRef<HTMLDivElement>(null);
  const para = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: para, offset: ["start 85%", "end 50%"] });
  const [hover, setHover] = useState<{ g: Group; x: number; y: number } | null>(null);

  useEffect(() => {
    for (const p of Object.values(previews)) {
      const img = new Image();
      img.src = asset(p.src);
    }
  }, []);

  const enter = (g: Group, e: React.PointerEvent<HTMLSpanElement>) => {
    if (!finePointer() || !box.current) return;
    const b = box.current.getBoundingClientRect();
    const rects = Array.from(e.currentTarget.getClientRects());
    const r =
      rects.find((rc) => e.clientX >= rc.left - 8 && e.clientX <= rc.right + 8 && e.clientY >= rc.top - 8 && e.clientY <= rc.bottom + 8) ??
      rects[rects.length - 1] ??
      e.currentTarget.getBoundingClientRect();
    const half = previews[g].width / 2;
    const rawX = r.left - b.left + r.width / 2;
    const x = b.width > previews[g].width + 24 ? Math.max(half + 12, Math.min(b.width - half - 12, rawX)) : rawX;
    setHover({ g, x, y: r.top - b.top });
  };

  // Group consecutive words of the same phrase so each phrase is one target.
  const out: React.ReactNode[] = [];
  for (let i = 0; i < words.length; ) {
    const g = words[i].g;
    if (!g) {
      out.push(<Word key={i} t={words[i]} i={i} n={words.length} p={scrollYProgress} />, " ");
      i++;
      continue;
    }
    const start = i;
    while (i < words.length && words[i].g === g) i++;
    const run = words.slice(start, i);
    const after = run[run.length - 1].after;
    out.push(
      <span
        key={start}
        onPointerEnter={(e) => enter(g, e)}
        onPointerLeave={() => setHover(null)}
        className={`ital cursor-default font-normal underline decoration-red/35 decoration-[0.045em] underline-offset-[0.16em] transition-[text-decoration-color,color] duration-300 ${
          hover?.g === g ? "text-red decoration-red" : ""
        }`}
      >
        {run.map((t, k) => (
          <span key={k}>
            <Word t={t} i={start + k} n={words.length} p={scrollYProgress} />
            {k < run.length - 1 ? " " : ""}
          </span>
        ))}
      </span>,
      after ? <Word key={`${start}-p`} t={{ w: after }} i={i - 1} n={words.length} p={scrollYProgress} /> : null,
      " "
    );
  }

  const pv = hover ? previews[hover.g] : null;
  const cardW = pv ? pv.width : 0;

  return (
    <section className="bg-paper py-28 md:py-40" aria-label="The idea">
    <div ref={box} className="wrap relative">
      <p
        ref={para}
        className="display text-[clamp(2.25rem,5.3vw,5.75rem)] font-[700] leading-[1.02] tracking-[-0.032em]"
      >
        <span className="sr-only">
          {spoken}
        </span>
        <span aria-hidden>{out}</span>
      </p>

      <AnimatePresence>
        {hover && pv && (
          <div
            key={hover.g}
            aria-hidden
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full pb-3.5"
            style={{ left: hover.x, top: hover.y, width: cardW }}
          >
          <motion.figure
            className="origin-bottom"
            initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: hover.g === "print" ? 2 : 1.5 }}
            exit={{ opacity: 0, scale: 0.85, rotate: -3, transition: { duration: 0.16 } }}
            transition={{ type: "spring", stiffness: 360, damping: 24, opacity: { duration: 0.16 } }}
          >
            {hover.g === "ooh" ? (
              <HoardingPreview src={pv.src} />
            ) : hover.g === "screen" ? (
              <TvPreview src={pv.src} />
            ) : (
              <img src={asset(pv.src)} alt="" className="block h-auto w-full rounded-[4px] shadow-[0_30px_60px_-24px_rgb(18_17_16/0.5)]" />
            )}
          </motion.figure>
          </div>
        )}
      </AnimatePresence>
    </div>
    </section>
  );
}
