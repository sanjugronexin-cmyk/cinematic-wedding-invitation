"use client";

import { useEffect, useState } from "react";
import {
  BREAKPOINTS,
  getViewportTier,
  type ViewportTier,
} from "@/lib/animation-config";

export interface ViewportTierState {
  readonly tier: ViewportTier;
  readonly width: number | null;
}

export function useViewportTier(): ViewportTierState {
  const [state, setState] = useState<ViewportTierState>({
    tier: "mobile",
    width: null,
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setState({
        tier: getViewportTier(width),
        width,
      });
    };

    const rafId = window.requestAnimationFrame(update);
    const desktopMq = window.matchMedia(BREAKPOINTS.desktop);
    const tabletMq = window.matchMedia(BREAKPOINTS.tablet);
    const mobileMq = window.matchMedia(BREAKPOINTS.mobile);

    desktopMq.addEventListener("change", update);
    tabletMq.addEventListener("change", update);
    mobileMq.addEventListener("change", update);
    window.addEventListener("orientationchange", update);

    return () => {
      window.cancelAnimationFrame(rafId);
      desktopMq.removeEventListener("change", update);
      tabletMq.removeEventListener("change", update);
      mobileMq.removeEventListener("change", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return state;
}
