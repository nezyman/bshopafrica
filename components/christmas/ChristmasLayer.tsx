"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { christmasHiddenPaths } from "@/config/theme";
import { Garland } from "./Svg";
import { useChristmas } from "./useChristmas";

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const FLAKES = Array.from({ length: 26 }, (_, i) => ({
  left: ((i * 37.7 + seeded(i, 1) * 9) % 100).toFixed(2),
  size: (3 + seeded(i, 2) * 4).toFixed(1),
  duration: (16 + seeded(i, 3) * 18).toFixed(1),
  delay: (-seeded(i, 4) * 34).toFixed(1),
  sway: (12 + seeded(i, 5) * 34).toFixed(0),
  opacity: (0.4 + seeded(i, 6) * 0.45).toFixed(2),
}));

function Snowfall() {
  return (
    <div aria-hidden="true" className="xmas-snow pointer-events-none fixed inset-0 z-[35] overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--sway": `${f.sway}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function ChristmasLayer() {
  const active = useChristmas();
  const pathname = usePathname();
  const [snowOn, setSnowOn] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) setSnowOn(false);
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setSnowOn(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!active) return null;
  const hidden = christmasHiddenPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));
  if (hidden) return null;
  const isHome = pathname === "/";

  return (
    <>
      {snowOn && <Snowfall />}
      <button
        type="button"
        aria-pressed={!snowOn}
        onClick={() => setSnowOn((v) => !v)}
        className="fixed bottom-2 left-2 z-[36] rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#4c1d95] shadow ring-1 ring-[#4c1d95]/30 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B21A8]"
      >
        {snowOn ? "Pause snow animation" : "Resume snow animation"}
      </button>
      {!isHome && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-24 z-[1] hidden lg:block">
          <Garland side="left" variant="page" className="absolute left-0 top-0 w-[210px] xl:w-[250px]" />
          <Garland side="right" variant="page" className="absolute right-0 top-0 w-[210px] xl:w-[250px]" />
        </div>
      )}
    </>
  );
}
