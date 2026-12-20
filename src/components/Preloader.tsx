import { PreloaderLogo } from "./Logo";
import { HmbMark } from "./HmbMark";

/** Plays on page load (see the inline script in Base.astro). HMB lands like steel, Bright rises to meet it, and the heart seals the match. Pure CSS, removes itself. */
export function Preloader() {
  return (
    <div className="preloader pointer-events-none fixed inset-0 z-[100] place-items-center bg-hmb" aria-hidden>
      <div className="pl-shake flex w-[min(64vw,440px)] flex-col items-center gap-5 text-ink">
        <HmbMark name="group" className="pl-hmb w-[62%]" />
        <svg viewBox="0 0 32 30" className="pl-heart mt-1 w-14 md:w-16" aria-hidden>
          <path d="M16 29C4 20 1 14 1 9a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 5-3 11-15 20z" fill="var(--color-red)" />
        </svg>
        <PreloaderLogo className="w-full overflow-visible" />
      </div>
    </div>
  );
}
