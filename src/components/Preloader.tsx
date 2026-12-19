import { PreloaderLogo } from "./Logo";
import { HmbMark } from "./HmbMark";

/** Plays on page load (see the inline script in Base.astro). HMB lands like steel, Bright rises to meet it. Pure CSS, removes itself. */
export function Preloader() {
  return (
    <div className="preloader pointer-events-none fixed inset-0 z-[100] place-items-center bg-hmb" aria-hidden>
      <div className="pl-shake flex w-[min(64vw,440px)] flex-col items-center gap-7 text-ink">
        <HmbMark name="group" className="pl-hmb w-[62%]" />
        <PreloaderLogo className="w-full overflow-visible" />
      </div>
    </div>
  );
}
