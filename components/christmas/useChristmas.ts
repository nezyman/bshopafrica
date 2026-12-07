"use client";

import { useEffect, useState } from "react";
import { christmasTheme, isChristmasWindowOpen } from "@/config/theme";

export function useChristmas(): boolean {
  const [active, setActive] = useState(christmasTheme);

  useEffect(() => {
    if (christmasTheme && !isChristmasWindowOpen()) setActive(false);
  }, []);

  return active;
}
