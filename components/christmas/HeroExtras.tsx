import type { ReactNode } from "react";
import { christmasCopy } from "@/config/theme";
import { Garland, GiftIcon, Holly, Sparkle, TreeIcon } from "./Svg";

export function HeroGarlands() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-24 z-0 hidden sm:block">
      <Garland side="left" variant="hero" className="absolute left-0 top-0 w-[210px] md:w-[270px] lg:w-[340px] xl:w-[380px]" />
      <Garland side="right" variant="hero" className="absolute right-0 top-0 w-[210px] md:w-[270px] lg:w-[340px] xl:w-[380px]" />
    </div>
  );
}

export function HeroWash() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(60% 55% at 76% 52%, rgba(196,160,236,0.16) 0%, rgba(196,160,236,0) 70%), linear-gradient(180deg, rgba(246,240,252,0.7) 0%, rgba(255,255,255,0) 40%)",
      }}
    />
  );
}

export function HolidayPill() {
  return (
    <div className="flex justify-center lg:justify-start">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#f4edfb] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4c1d95] shadow-[0_4px_18px_rgba(107,33,168,0.12)] ring-1 ring-white sm:text-[11px]">
        <Sparkle className="h-3 w-3 shrink-0" />
        {christmasCopy.pill}
        <Sparkle className="h-3 w-3 shrink-0" />
      </span>
    </div>
  );
}

export function PrimaryButtonWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex [&>a]:flex-1 sm:[&>a]:flex-none">
      <div className="pointer-events-none absolute -inset-[3px] rounded-full border-2 border-[#e2bd66]/80 shadow-[0_0_14px_rgba(226,189,102,0.45)]" />
      {children}
      <Sparkle className="pointer-events-none absolute -left-3 -top-3 h-5 w-5" />
      <GiftIcon className="pointer-events-none absolute -bottom-3 -right-2 z-20 hidden h-7 w-7 drop-shadow-md sm:block" />
    </div>
  );
}

export function SecondaryButtonWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex [&>a]:flex-1 sm:[&>a]:flex-none">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-4 z-20 origin-center rotate-[16deg] drop-shadow-[0_3px_5px_rgba(80,30,40,0.25)] sm:-right-7 sm:-top-3"
      >
        <span
          className="flex items-center text-[10px] font-semibold text-[#6e1f2c] sm:text-xs"
          style={{
            clipPath: "polygon(0 0,100% 0,calc(100% - 6px) 50%,100% 100%,0 100%,6px 50%)",
          }}
        >
          <span className="h-6 w-2 bg-[#b3263a] sm:h-7" />
          <span
            className="flex h-6 items-center gap-1 px-2 sm:h-7 sm:gap-1.5 sm:px-3"
            style={{ background: "linear-gradient(180deg,#fdf4de,#f1ddb0)" }}
          >
            <TreeIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap font-serif italic">{christmasCopy.ribbon}</span>
          </span>
          <span className="h-6 w-2 bg-[#2f6a41] sm:h-7" />
        </span>
      </span>
    </div>
  );
}

export function TrustSparkle({ delay = 0 }: { delay?: number }) {
  return (
    <Sparkle
      className="xmas-twinkle hidden h-2.5 w-2.5 shrink-0 -translate-y-1.5 sm:block"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

export function HeroBadgeFestive({ kind }: { kind: "hosting" | "uptime" }) {
  if (kind === "hosting") {
    return (
      <>
        <Holly className="pointer-events-none absolute -right-3 -top-4 h-8 w-9" />
        <svg viewBox="0 0 20 34" className="pointer-events-none absolute -bottom-6 left-1 h-8 w-5" aria-hidden="true" focusable="false">
          <line x1="10" y1="0" x2="10" y2="14" stroke="#a9a3b8" strokeWidth="1" />
          <rect x="8" y="12" width="4" height="3" rx="1" fill="#8a6a24" />
          <circle cx="10" cy="23" r="8" fill="#d4af6a" />
          <ellipse cx="7.5" cy="19.5" rx="2.4" ry="1.4" fill="#fff" opacity="0.6" transform="rotate(-30 7.5 19.5)" />
        </svg>
      </>
    );
  }
  return <Sparkle className="xmas-twinkle pointer-events-none absolute -right-2 -top-2 h-6 w-6" color="#f6dc92" />;
}
