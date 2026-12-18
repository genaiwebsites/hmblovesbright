import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { biodata } from "../content";
import { useReveal } from "../lib/useReveal";
import { Clients } from "./Clients";
import { HmbMark } from "./HmbMark";
import { Logo } from "./Logo";

function Side({ who, children }: { who: "hmb" | "bright"; children: React.ReactNode }) {
  return (
    <>
      <div className={`flex h-[clamp(5.5rem,9vw,8rem)] items-center px-6 md:px-10 ${who === "bright" ? "md:justify-end" : ""}`}>{children}</div>
      {biodata.map((b) => (
        <dl key={b.label} className="border-t border-ink/20 px-6 py-5 md:px-10 md:py-6">
          <dt className="text-[0.9375rem] text-ink/75">{b.label}</dt>
          <dd className="display mt-1 text-[clamp(1.2rem,1.75vw,1.6rem)] font-[700] leading-[1.15] tracking-[-0.015em]">{b[who]}</dd>
        </dl>
      ))}
    </>
  );
}

/**
 * The matrimonial page. Two biodatas come in from either side and lock
 * together as you scroll; when they meet, the stamp comes down.
 */
export function Match() {
  const head = useReveal<HTMLDivElement>();
  const quote = useReveal<HTMLElement>();
  const pair = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pair, offset: ["start 0.95", "start 0.3"] });
  const left = useTransform(scrollYProgress, [0, 1], ["-34%", "0%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["34%", "0%"]);
  const tiltL = useTransform(scrollYProgress, [0, 1], [-5, 0]);
  const tiltR = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const met = useInView(pair, { once: true, margin: "0px 0px -68% 0px" });

  return (
    <section id="match" className="overflow-hidden bg-paper pt-24 md:pt-36" aria-labelledby="match-title">
      <div className="wrap">
        <div ref={head} className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 id="match-title" className="reveal display text-h2 font-[900] lg:col-span-7">
            Biodata exchanged. Families approve.
          </h2>
          <div className="reveal lg:col-span-4 lg:col-start-9" style={{ "--d": "100ms" } as React.CSSProperties}>
            <p className="match-ad rotate-[1.5deg] bg-paper-3 p-5 text-[1.125rem] leading-[1.4] shadow-[0_18px_40px_-24px_rgb(18_17_16/0.6)]">
              <strong>Seeking alliance</strong> for a strong, well-settled steel group from Kolkata, b. 2000. Very dependable.
              Does not bend. Looking for a bright, creative partner who can do the talking.
            </p>
          </div>
        </div>

        <div ref={pair} className="relative mt-20 grid gap-4 md:mt-28 md:grid-cols-2 md:gap-0">
          <motion.div className="match-side bg-hmb motion-reduce:!transform-none" style={{ x: left, rotate: tiltL }}>
            <Side who="hmb">
              <HmbMark name="group" title="HMB Group" className="h-[58%] w-auto" />
            </Side>
          </motion.div>
          <motion.div className="match-side bg-paper-3 motion-reduce:!transform-none" style={{ x: right, rotate: tiltR }}>
            <Side who="bright">
              <span role="img" aria-label="Bright">
                <Logo className="h-[clamp(2.2rem,3.6vw,3.2rem)] w-auto" />
              </span>
            </Side>
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-3 motion-reduce:!transform-none motion-reduce:!opacity-100 top-0 z-10 -mt-[clamp(2.4rem,4.4vw,4rem)] md:left-1/2 md:right-auto md:-ml-[clamp(3.6rem,6vw,5.5rem)]"
            initial={false}
            animate={met ? { scale: 1, opacity: 1, rotate: -12 } : { scale: 2.6, opacity: 0, rotate: 8 }}
            transition={{ duration: 0.34, ease: [0.6, 0, 0.9, 0.5], delay: 0.1 }}
          >
            <div className="grid size-[clamp(7.2rem,12vw,11rem)] place-items-center rounded-full bg-red-ink p-1.5 text-white">
              <div className="grid size-full place-content-center rounded-full border-2 border-white text-center">
                <span className="display text-[clamp(1.7rem,3.2vw,3rem)] font-[900] leading-none tracking-[-0.03em]">36/36</span>
                <span className="mt-1 text-[clamp(0.8rem,1.2vw,1.05rem)] font-medium leading-tight">gun mil gaye</span>
              </div>
            </div>
          </motion.div>
        </div>

        <figure ref={quote} className="mt-24 grid gap-8 md:mt-36 lg:grid-cols-12">
          <blockquote className="reveal display text-[clamp(1.7rem,3.3vw,3.2rem)] font-[700] leading-[1.06] tracking-[-0.025em] lg:col-span-9">
            <p>
              “We have been working with Bright for over 35 years now. We are very happy with the quality of work and would highly
              recommend them.”
            </p>
          </blockquote>
          <figcaption className="reveal text-[1.0625rem] leading-snug lg:col-span-3 lg:self-end" style={{ "--d": "100ms" } as React.CSSProperties}>
            <strong className="block font-semibold">Harshil Agarwal</strong>
            Vice President, Sobisco Biscuits
          </figcaption>
        </figure>
      </div>
      <div className="mt-20 border-t border-line bg-paper-3 py-10 md:mt-28 md:py-12">
        <p className="wrap mb-7 text-[1.0625rem]">Ask around. These families know us well.</p>
        <Clients />
      </div>
    </section>
  );
}
