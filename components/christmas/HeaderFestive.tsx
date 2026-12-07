import type { ReactNode } from "react";
import { Holly, SantaHat } from "./Svg";

export function LogoHat() {
  return (
    <SantaHat className="pointer-events-none absolute -left-2 -top-2.5 z-10 h-6 w-7 -rotate-[14deg] lg:h-7 lg:w-8" />
  );
}

export function HollyWrap({ active, children }: { active: boolean; children: ReactNode }) {
  if (!active) return <>{children}</>;
  return (
    <span className="relative inline-flex">
      {children}
      <Holly className="pointer-events-none absolute -right-2.5 -top-3.5 z-10 h-6 w-7" />
    </span>
  );
}
