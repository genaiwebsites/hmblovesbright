import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";
import { clients } from "../content";
import { asset } from "../lib/media";

/** Client logos on a belt that speeds up with the scroll and reverses with it. */
export function Clients() {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const belt = useRef<HTMLDivElement>(null);
  const live = useInView(belt);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!live || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let move = dir.current * -1.6 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += move * Math.abs(f);
    base.set(base.get() + move);
  });

  return (
      <div ref={belt} className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <motion.ul className="flex w-max items-center will-change-transform" style={{ x }} aria-label="Some of Bright’s clients">
          {[...clients, ...clients].map((c, i) => (
            <li
              key={i}
              aria-hidden={i >= clients.length}
              className="logo-tile flex h-20 w-[clamp(140px,15vw,220px)] shrink-0 items-center justify-center px-6 md:h-24 md:px-9"
            >
              <img src={asset(c.src)} alt={i < clients.length ? c.name : ""} width={c.w} height={c.h} loading="lazy" className="max-h-full max-w-full object-contain" />
            </li>
          ))}
        </motion.ul>
      </div>
  );
}
