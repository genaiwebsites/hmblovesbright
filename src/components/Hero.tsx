import { Billboard } from "./Billboard";
import { Crowd } from "./Crowd";
import { Button } from "./Button";
import { scrollToHash } from "../lib/smooth";

const v = (o: Record<string, string | number>) => o as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-hmb [--crowd:clamp(140px,20svh,200px)] md:h-[100svh] md:min-h-[620px] md:[--crowd:clamp(180px,27svh,290px)]"
      aria-label="Introduction"
    >
      <div className="wrap relative flex flex-1 flex-col pb-[var(--crowd)] pt-24 md:pt-28 lg:pt-[max(5.5rem,13svh)]">
        <div className="relative z-10 lg:max-w-[54%]">
          <h1 className="display text-[clamp(3.6rem,min(9.4vw,15svh),9.4rem)] font-[900] leading-[0.97] tracking-[-0.04em]">
            <span className="line-mask w-max min-w-full">
              <span style={v({ "--i": 0 })}>HMB,</span>
            </span>
            <span className="line-mask w-max min-w-full">
              <span style={v({ "--i": 1 })} className="whitespace-nowrap">
                meet Bright
                <span aria-hidden className="ml-[0.03em] inline-block size-[0.17em] rounded-full bg-red align-baseline" />
                <span className="sr-only">.</span>
              </span>
            </span>
          </h1>

          <div className="fade-in mt-6 md:mt-[min(2rem,3svh)]" style={v({ "--d": "380ms" })}>
            <p className="max-w-[34rem] text-lg leading-snug md:text-xl">
              You make the steel that homes lean on. We make the ads that people look up at. So we went ahead
              and made you a few.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-[min(2rem,3svh)]">
              <Button href="#front-page" size="lg">See your campaign</Button>
              <a
                href="#haan"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#haan");
                }}
                className="group inline-flex items-center text-[0.95rem] font-medium"
              >
                <span className="roll">
                  <span>Skip to the proposal</span>
                  <span aria-hidden>Skip to the proposal</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className="fade-in absolute bottom-0 right-[clamp(1rem,3.6vw,3.5rem)] top-[max(29rem,56svh)] flex w-[min(82vw,400px)] md:top-[48svh] md:w-[min(50vw,440px)] lg:top-[max(6rem,12svh)] lg:w-[min(41vw,82svh,720px)]"
        style={v({ "--d": "560ms" })}
      >
        <Billboard className="w-full" />
      </div>

      <Crowd className="absolute inset-x-0 bottom-0 z-20 h-[var(--crowd)] w-full" />
    </section>
  );
}
