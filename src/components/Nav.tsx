import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { NavLogo } from "./Logo";
import { HmbMark } from "./HmbMark";
import { Button } from "./Button";
import { nav } from "../content";
import { scrollToHash } from "../lib/smooth";

const ease = [0.16, 1, 0.3, 1] as const;

/** The two logos side by side, three chapters and the one thing we are asking for. */
export function Nav() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    setCompact(y > 160);
    setSolid(y > 24);
  });

  useEffect(() => {
    const sections = nav.map((l) => document.querySelector<HTMLElement>(l.href)).filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = `#${e.target.id}`;
          if (e.isIntersecting) setActive(id);
          else setActive((cur) => (cur === id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-[background-color,box-shadow] duration-500 ${solid ? "bg-paper/95 shadow-[0_1px_0_var(--color-line)]" : ""}`}>
        <nav className="wrap flex h-16 items-center justify-between md:h-[76px]" aria-label="Primary">
          <a href="#top" onClick={(e) => go(e, "#top")} className="-m-2 flex items-center gap-3 p-2 md:gap-4" aria-label="HMB and Bright, back to top">
            <HmbMark name="group" className="h-[30px] w-auto md:h-[34px]" />
            <svg viewBox="0 0 12 12" className="size-2.5 text-ink" aria-hidden>
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <NavLogo compact={compact} className="h-[24px] w-auto overflow-visible md:h-[28px]" />
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-paper-3 p-1 lg:flex">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  aria-current={active === l.href ? "true" : undefined}
                  className="group relative flex h-9 items-center rounded-full px-4 text-[0.9rem] text-ink-2 transition-colors duration-300 hover:text-ink aria-[current]:text-ink"
                >
                  {active === l.href && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-hmb" transition={{ duration: 0.6, ease }} />}
                  <span className="roll">
                    <span>{l.label}</span>
                    <span aria-hidden>{l.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <Button href="#haan">Say haan</Button>
        </nav>
      </div>
    </header>
  );
}
