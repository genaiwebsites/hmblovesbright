import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ads, type Ad, type AdId } from "../content";
import { asset } from "../lib/media";
import { pauseScroll, resumeScroll, scrollToHash } from "../lib/smooth";
import { useReveal } from "../lib/useReveal";
import { Halftone } from "./Halftone";

const ease = [0.16, 1, 0.3, 1] as const;
const byId = Object.fromEntries(ads.map((a) => [a.id, a])) as Record<AdId, Ad>;
const tilt: Record<AdId, number> = { "chhat-hand": -2.5, "chhat-giant": 4, grillguard: -6, stainless: 2.5 };

type Paper = { key: number; id: AdId };

/**
 * Four front pages thrown at your doorstep. Each one spins in from nowhere,
 * the way headlines arrive in old films, and lands on the pile.
 */
export function FrontPage() {
  const head = useReveal<HTMLDivElement>();
  const list = useReveal<HTMLUListElement>();
  const table = useRef<HTMLDivElement>(null);
  const inView = useInView(table, { once: true, margin: "0px 0px -30% 0px" });
  const [pile, setPile] = useState<Paper[]>([{ key: 0, id: ads[0].id }]);
  const [current, setCurrent] = useState<AdId>(ads[0].id);
  const [zoom, setZoom] = useState<Ad | null>(null);
  const count = useRef(1);
  const touched = useRef(false);
  const opener = useRef<HTMLElement | null>(null);

  const land = (id: AdId) => setPile((p) => [...p, { key: count.current++, id }].slice(-5));
  const pick = (id: AdId) => {
    touched.current = true;
    if (id === current) return;
    setCurrent(id);
    land(id);
    // On phones the list sits under the pile: bring the pile back so the throw is seen.
    if (table.current!.getBoundingClientRect().bottom < innerHeight * 0.35) scrollToHash("#front-pile");
  };

  // The morning delivery: the other three land first, the lead story last.
  useEffect(() => {
    if (!inView || touched.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPile([]);
    const run = [ads[1], ads[2], ads[3], ads[0]];
    const timers = run.map((a, i) => window.setTimeout(() => !touched.current && land(a.id), 150 + i * 420));
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section id="front-page" className="overflow-hidden bg-paper-2 py-24 md:py-36" aria-labelledby="front-title">
      <div className="wrap">
        <div ref={head} className="max-w-[60rem]">
          <h2 id="front-title" className="reveal display text-h2 font-[900]">
            Good morning, front page.
          </h2>
          <p className="reveal mt-5 max-w-[38rem] text-lg text-ink-2" style={{ "--d": "80ms" } as React.CSSProperties}>
            India still opens the paper with its chai. Here is how HMB looks next to the cup. Pick a story and we will
            throw it over.
          </p>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <div ref={table} id="front-pile" className="relative scroll-mt-24 mx-auto aspect-[880/1350] w-[min(84vw,520px)] lg:col-span-6 lg:w-[min(100%,540px)]">
            {pile.map((p, i) => {
              const top = i === pile.length - 1;
              return (
                <motion.button
                  key={p.key}
                  type="button"
                  tabIndex={top ? 0 : -1}
                  aria-hidden={!top}
                  aria-label={`Open the ${byId[p.id].brand} ad full size`}
                  data-cursor="Read"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setZoom(byId[p.id]);
                  }}
                  className="absolute inset-0 origin-center shadow-[0_30px_60px_-22px_rgb(18_17_16/0.55),0_2px_5px_rgb(18_17_16/0.2)]"
                  initial={p.key === 0 ? false : { scale: 0.03, rotate: -1080, opacity: 0 }}
                  animate={{ scale: 1, rotate: tilt[p.id], opacity: 1 }}
                  transition={{ duration: 1.05, ease: [0.2, 0.75, 0.25, 1], opacity: { duration: 0.15 } }}
                >
                  <img src={asset(`hmb/page-${p.id}.webp`)} alt={byId[p.id].alt} width={880} height={1350} className="size-full" />
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
            <ul ref={list} className="border-t border-ink">
              {ads.map((a, i) => {
                const on = a.id === current;
                return (
                  <li key={a.id} className="reveal border-b border-ink/20" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                    <button type="button" onClick={() => pick(a.id)} aria-expanded={on} className="group block w-full py-5 text-left">
                      <span className="flex items-start justify-between gap-5">
                        <span className="display text-[clamp(1.45rem,2.3vw,2.1rem)] font-[800] leading-[1.05] tracking-[-0.02em]">{a.line}</span>
                        <span
                          aria-hidden
                          className={`mt-2 size-3.5 shrink-0 rounded-full border-2 transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-out-expo)] ${
                            on ? "border-red bg-red" : "border-ink/40 group-hover:scale-125 group-hover:border-red"
                          }`}
                        />
                      </span>
                      <span className="mt-1 block text-[0.9375rem] text-ink-2">{a.brand}</span>
                    </button>
                    <div className="grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]" style={{ gridTemplateRows: on ? "1fr" : "0fr" }} inert={!on}>
                      <div className="overflow-hidden">
                        <p className="max-w-[34rem] pb-6 text-[1.0625rem] leading-relaxed">{a.thinking}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 max-w-[34rem] text-[1.0625rem] leading-relaxed">
              <strong className="font-semibold">From pitch to print is a short walk.</strong> Bright is accredited with the INS, so we
              book every newspaper directly: national dailies, regional editions and language papers.
            </p>
            <p className="mt-3 text-[0.875rem] text-ink-2">Front pages shown are mock-ups made for this pitch.</p>
          </div>
        </div>
      </div>

      <AnimatePresence
        onExitComplete={() => {
          opener.current?.focus({ preventScroll: true });
        }}
      >
        {zoom && <Zoom key={zoom.id} ad={zoom} onClose={() => setZoom(null)} />}
      </AnimatePresence>
    </section>
  );
}

/** The artwork on its own, developing out of a print screen as it opens. */
function Zoom({ ad, onClose }: { ad: Ad; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus({ preventScroll: true });
    pauseScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        e.preventDefault(); // Close is the only control in here.
        close.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      resumeScroll();
    };
  }, []);
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`${ad.brand}: ${ad.line}`}>
      <motion.div className="absolute inset-0 bg-hmb" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} />
      <motion.div
        className="relative h-[min(84svh,132vw)] shadow-[0_40px_90px_-30px_rgb(18_17_16/0.6)]"
        style={{ aspectRatio: "1120 / 1600" }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
        transition={{ duration: 0.6, ease }}
      >
        <Halftone src={asset(`hmb/ad-${ad.id}.webp`)} alt={ad.alt} width={1120} height={1600} className="size-full" imgClassName="size-full" />
      </motion.div>
      <button
        ref={close}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-ink text-paper md:right-8 md:top-8"
      >
        <svg viewBox="0 0 12 12" className="size-4" aria-hidden>
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
    </div>
  );
}
