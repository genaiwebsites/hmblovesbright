import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { film } from "../content";
import { asset } from "../lib/media";
import { useReveal } from "../lib/useReveal";
import { GLOW, SCENES } from "./FilmScenes";

/**
 * A 25-second TV spot, playing as an animated storyboard on the family set.
 * It starts when the TV is on screen, stops when it is not, and lights the room.
 */
export function Film() {
  const head = useReveal<HTMLDivElement>();
  const tv = useRef<HTMLDivElement>(null);
  const inView = useInView(tv, { amount: 0.45 });
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0); // restarts the scene when its own frame is picked again
  const [wants, setWants] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setWants(false);
  }, []);
  const playing = wants && inView;
  const go = (i: number) => {
    setScene(i);
    setRun((r) => r + 1);
  };
  const Scene = SCENES[scene];

  return (
    <section id="film" className="relative overflow-hidden bg-[#141b4d] pb-28 pt-24 text-paper md:pb-40 md:pt-36" aria-labelledby="film-title">
      <div className="wrap">
        <div ref={head} className="grid gap-6 lg:grid-cols-12">
          <h2 id="film-title" className="reveal display text-h2 font-[900] lg:col-span-7">
            Then it’s nine o’clock.
          </h2>
          <p className="reveal max-w-[34rem] text-lg leading-snug text-paper/85 lg:col-span-5 lg:self-end" style={{ "--d": "80ms" } as React.CSSProperties}>
            Dinner is on, the remote has been fought over and the whole family is in one room. Here is a 25-second film we
            would love to make for Chhat.
          </p>
        </div>

        <div className="relative mt-14 md:mt-20">
          <div ref={tv} className="relative mx-auto w-full max-w-[min(1020px,118svh)]">
            <div aria-hidden className="absolute -inset-[9%] rounded-full opacity-70 blur-[80px] transition-colors duration-1000" style={{ backgroundColor: GLOW[scene] }} />
            <div className={`relative rounded-[14px] bg-ink p-[1.1%] pb-[2.6%] shadow-[0_50px_90px_-40px_rgb(0_0_0/0.9)] md:rounded-[20px] ${playing ? "" : "fs-paused"}`}>
              <div
                className="relative aspect-video overflow-hidden rounded-[6px] bg-black md:rounded-[10px]"
                role="img"
                aria-label={`Storyboard frame ${scene + 1} of 5. ${film[scene].title}: ${film[scene].caption}`}
              >
                <svg key={`${scene}-${run}`} viewBox="0 0 960 540" className="fs-in absolute inset-0 size-full">
                  <Scene />
                </svg>
                {scene < SCENES.length - 1 && (
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={scene}
                      className="absolute inset-x-[4%] bottom-[4.5%] hidden text-center text-[clamp(0.95rem,1.9vw,1.6rem)] font-medium leading-snug sm:block"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { delay: 0.35, duration: 0.3 } }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    >
                      <span className="box-decoration-clone bg-ink/90 px-3 py-1 text-white">{film[scene].caption}</span>
                    </motion.p>
                  </AnimatePresence>
                )}
              </div>
              <span aria-hidden className="absolute bottom-[1%] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-red md:size-2" />
            </div>
            <div aria-hidden className="relative mx-auto h-5 w-[26%] bg-ink md:h-8" />
            <div aria-hidden className="relative h-4 rounded-[4px] bg-ink md:h-6" />
            <img src={asset("peeps/sitting-08.webp")} alt="" loading="lazy" className="pointer-events-none absolute bottom-0 right-[94%] hidden h-[38%] w-auto max-w-none xl:block" />
            <img src={asset("peeps/sitting-12.webp")} alt="" loading="lazy" className="pointer-events-none absolute bottom-0 left-[99%] hidden h-[44%] w-auto max-w-none -scale-x-100 xl:block" />
          </div>

          <p className="relative mt-5 min-h-[3.2rem] text-center leading-snug sm:hidden">{film[scene].caption}</p>

          <div className="relative mx-auto mt-6 flex max-w-[min(1020px,118svh)] items-start gap-3 md:mt-12 md:gap-5">
            <button
              type="button"
              onClick={() => setWants((v) => !v)}
              aria-label={wants ? "Pause the film" : "Play the film"}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-red-ink text-white transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-110 md:size-16"
            >
              <svg viewBox="0 0 16 16" className="size-4 md:size-5" fill="currentColor" aria-hidden>
                {wants ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 1.5l10 6.5-10 6.5z" />}
              </svg>
            </button>
            <ol className="grid flex-1 grid-cols-5 gap-2 md:gap-4">
              {film.map((f, i) => {
                const Still = SCENES[i];
                const on = i === scene;
                return (
                  <li key={f.title}>
                    <button type="button" onClick={() => go(i)} aria-label={`Frame ${i + 1}: ${f.title}`} aria-current={on || undefined} className="group block w-full text-left">
                      <span className={`relative block aspect-video overflow-hidden rounded-[4px] ring-2 transition-[opacity,box-shadow] duration-300 md:rounded-[6px] ${on ? "ring-paper" : "opacity-70 ring-transparent group-hover:opacity-100"}`}>
                        <svg viewBox="0 0 960 540" className="fs-still size-full" aria-hidden>
                          <Still />
                        </svg>
                        {on && (
                          <span
                            key={run}
                            aria-hidden
                            className="absolute inset-x-0 bottom-0 h-1 origin-left bg-red md:h-1.5"
                            style={{ animation: "bb-progress 5s linear both", animationPlayState: playing ? "running" : "paused" }}
                            onAnimationEnd={() => go((scene + 1) % SCENES.length)}
                          />
                        )}
                      </span>
                      <span className="mt-2 hidden text-[0.9375rem] leading-tight text-paper/85 sm:block">{f.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-[1020px] md:mt-16">
          <p className="max-w-[44rem] text-lg leading-snug text-paper/90">
            Why it works: everyone in Bengal has owned that bucket. The film never explains the sheet. It shows you the one
            house on the lane that slept. We would shoot it in our own production house, then plan and buy the prime-time slots.
          </p>
        </div>
      </div>
    </section>
  );
}
