import { HMB } from "./hmb-marks";

/** One of HMB's own logos. `mono` draws it in a single colour. */
export function HmbMark({ name, className, mono, title }: { name: keyof typeof HMB; className?: string; mono?: boolean; title?: string }) {
  const m = HMB[name];
  return (
    <svg viewBox={`0 0 ${m.w} ${m.h}`} className={className} fillRule="evenodd" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d={m.k} fill="currentColor" />
      {m.b && <path d={m.b} fill={mono ? "currentColor" : "var(--color-hmb-blue)"} />}
      {m.r && <path d={m.r} fill={mono ? "currentColor" : "var(--color-red)"} />}
      {m.red.length > 0 && <polygon points={m.red.map((p) => p.join()).join(" ")} fill={mono ? "currentColor" : "var(--color-red)"} />}
    </svg>
  );
}
