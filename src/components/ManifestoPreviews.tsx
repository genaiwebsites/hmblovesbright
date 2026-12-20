import { asset } from "../lib/media";
import { Logo } from "./Logo";

const LAMPS = [0.14, 0.38, 0.62, 0.86];

/**
 * Miniature highway hoarding preview for the "on the highway" hover state:
 * gooseneck lamps, riveted steel bezel, Bright operator plate, catwalk
 * railing, braced twin columns, and concrete footing plinths.
 */
export function HoardingPreview({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="flex w-full flex-col items-stretch drop-shadow-[0_28px_46px_rgba(18,17,16,0.48)]">
      {/* Gooseneck overhead lamps */}
      <div className="relative h-[16px]" aria-hidden>
        {LAMPS.map((x) => (
          <div key={x} className="absolute bottom-0 h-full -translate-x-1/2" style={{ left: `${x * 100}%` }}>
            <svg viewBox="0 0 36 32" className="h-full w-auto overflow-visible" fill="none">
              <path d="M16 32V14c0-4.5 3-7.5 7.5-7.5" stroke="#121110" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M19 2h11l2.5 7H16.5z" fill="#1d1b19" />
              <rect x="17" y="8.5" width="15" height="2.2" rx="1.1" fill="#ffe6b5" />
            </svg>
          </div>
        ))}
      </div>

      {/* Riveted steel bezel + 16:9 ad face */}
      <div className="relative rounded-[6px] bg-[linear-gradient(180deg,#2e2b28,#121110_42%)] p-[6px] shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
        {[
          "left-[3px] top-[3px]",
          "right-[3px] top-[3px]",
          "left-[3px] bottom-[3px]",
          "right-[3px] bottom-[3px]",
        ].map((pos) => (
          <span key={pos} className={`absolute size-[3px] rounded-full bg-[#5a554f] ${pos}`} />
        ))}

        <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-ink">
          <img src={asset(src)} alt={alt} className="block size-full object-cover" />
          {/* Warm top lamp wash + subtle vinyl vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: LAMPS.map(
                (x) => `radial-gradient(46% 68% at ${x * 100}% -10%, rgb(255 238 205 / 0.36), transparent 72%)`
              ).join(","),
            }}
          />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgb(0_0_0/0.25)]" />
        </div>

        {/* Bright operator plate */}
        <span className="absolute -bottom-[7px] left-1/2 flex h-[14px] -translate-x-1/2 items-center rounded-[2px] bg-[#0b0b0a] px-2 shadow-[0_2px_6px_rgb(0_0_0/0.4)]">
          <Logo className="h-[7px] w-auto text-white" title="Bright" />
        </span>
      </div>

      {/* Catwalk deck & safety railing */}
      <div className="mx-[3%] mt-[2px]">
        <div className="h-[9px] border-x-[1.5px] border-t-[1.5px] border-ink bg-[repeating-linear-gradient(90deg,#121110_0_1px,transparent_1px_9px)]" />
        <div className="h-[3px] bg-ink" />
      </div>

      {/* Twin braced steel columns & concrete footing plinths */}
      <div className="relative h-[28px]">
        {[25, 75].map((x) => (
          <div key={x} className="absolute inset-y-0 -translate-x-1/2" style={{ left: `${x}%` }}>
            <div className="mx-auto h-full w-[8px] bg-[linear-gradient(90deg,#121110_0_22%,#34302c_22%_48%,#121110_48%)]" />
            <div className="absolute -bottom-[3px] left-1/2 h-[5px] w-[18px] -translate-x-1/2 rounded-t-[2px] border border-ink bg-[#8f8a82]" />
          </div>
        ))}
        {/* Diagonal X cross-bracing between columns */}
        <svg viewBox="0 0 100 26" preserveAspectRatio="none" className="absolute inset-x-[25%] top-[2px] h-[21px] w-[50%]" fill="none">
          <line x1="0" y1="0" x2="100" y2="26" stroke="#121110" strokeWidth="2.2" />
          <line x1="100" y1="0" x2="0" y2="26" stroke="#121110" strokeWidth="2.2" />
          <line x1="0" y1="13" x2="100" y2="13" stroke="#121110" strokeWidth="2.4" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Miniature television set preview for the "on TV" hover state:
 * V-antennas, warm walnut/graphite cabinet, beveled CRT screen with glass
 * reflection & LIVE indicator, rotary dials, speaker grille, and splayed legs.
 */
export function TvPreview({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="flex w-full flex-col items-center drop-shadow-[0_28px_46px_rgba(18,17,16,0.48)]">
      {/* Telescopic rabbit-ear V-antennas */}
      <svg viewBox="0 0 120 34" className="-mb-[1px] h-[28px] w-[108px] overflow-visible" fill="none" aria-hidden>
        <path d="M56 32 L26 5" stroke="#121110" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M64 32 L94 5" stroke="#121110" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M56 32 L26 5" stroke="#c8cdd4" strokeWidth="1" strokeLinecap="round" />
        <path d="M64 32 L94 5" stroke="#c8cdd4" strokeWidth="1" strokeLinecap="round" />
        <circle cx="25" cy="4.5" r="2.6" fill="#121110" />
        <circle cx="95" cy="4.5" r="2.6" fill="#121110" />
        <rect x="46" y="29" width="28" height="6" rx="2.5" fill="#1c1a18" stroke="#121110" strokeWidth="1.4" />
      </svg>

      {/* Walnut-trimmed TV cabinet */}
      <div className="relative w-full rounded-[13px] border-2 border-ink bg-[linear-gradient(180deg,#5a3e28,#3a2618_60%,#291a10)] p-[8px] shadow-[inset_0_1px_0_rgb(255_255_255/0.22)]">
        <div className="flex items-stretch gap-[7px] rounded-[8px] bg-[#191715] p-[6px] shadow-[inset_0_2px_6px_rgb(0_0_0/0.65)]">
          {/* Beveled TV screen */}
          <div className="relative min-w-0 flex-1 overflow-hidden rounded-[7px] border border-[#090908] bg-[#0b0b0a] shadow-[inset_0_0_12px_rgb(0_0_0/0.8)]">
            <div className="relative aspect-[16/9] overflow-hidden">
              <img src={asset(src)} alt={alt} className="block size-full object-cover" />
              {/* Subtle scanline texture & curved glass reflection */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "repeating-linear-gradient(0deg, rgb(0 0 0 / 0.45) 0 1px, transparent 1px 3px)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "linear-gradient(125deg, rgb(255 255 255 / 0.18) 0%, rgb(255 255 255 / 0.04) 36%, transparent 52%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 rounded-[7px] shadow-[inset_0_0_18px_rgb(0_0_0/0.38)]" />
              {/* Tiny broadcast corner pill */}
              <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-[3px] bg-ink/75 px-1.5 py-[2px] text-[7px] font-semibold tracking-[0.1em] text-white">
                <span className="size-1 rounded-full bg-red" />
                TV
              </span>
            </div>
          </div>

          {/* Right-side control & speaker console */}
          <div className="flex w-[34px] shrink-0 flex-col items-center justify-between rounded-[5px] bg-[linear-gradient(180deg,#2c2926,#1f1d1a)] px-1 py-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
            {/* Rotary channel & volume dials */}
            <div className="flex flex-col items-center gap-2">
              {[32, -40].map((deg, idx) => (
                <div
                  key={idx}
                  className="relative grid size-[19px] place-items-center rounded-full border border-[#0b0b0a] bg-[radial-gradient(circle_at_35%_30%,#e4e7ec,#8d949e)] shadow-[0_1px_3px_rgb(0_0_0/0.6)]"
                >
                  <span
                    className="h-[7px] w-[1.5px] origin-bottom rounded-full bg-ink"
                    style={{ transform: `rotate(${deg}deg) translateY(-2px)` }}
                  />
                </div>
              ))}
            </div>

            {/* Speaker grille slots */}
            <div className="flex w-full flex-col gap-[2.5px] px-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="h-[1.5px] w-full rounded-full bg-[#0c0b0a] shadow-[0_1px_0_rgb(255_255_255/0.06)]" />
              ))}
            </div>

            {/* Standby red LED + mini power indicator */}
            <div className="flex items-center gap-1">
              <span className="size-[4.5px] rounded-full bg-red shadow-[0_0_5px_#ff1616]" />
              <span className="h-[2px] w-[8px] rounded-full bg-[#55514b]" />
            </div>
          </div>
        </div>
      </div>

      {/* Splayed mid-century TV stand legs */}
      <div className="flex w-[74%] justify-between px-2" aria-hidden>
        <div className="h-[15px] w-[6px] origin-top rotate-[14deg] rounded-b-[2px] border border-ink bg-[#3a2618]" />
        <div className="h-[15px] w-[6px] origin-top -rotate-[14deg] rounded-b-[2px] border border-ink bg-[#3a2618]" />
      </div>
    </div>
  );
}
