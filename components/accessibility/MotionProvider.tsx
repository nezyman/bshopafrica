"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = document.documentElement;
    const sync = () => setPaused(el.classList.contains("a11y-no-motion"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  return <MotionConfig reducedMotion={paused ? "always" : "user"}>{children}</MotionConfig>;
}
