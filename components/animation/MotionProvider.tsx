"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

interface MotionScrollContextValue {
  readonly isLenisActive: boolean;
  readonly reducedMotion: boolean;
  readonly isTouchDevice: boolean;
  readonly scrollTo: (target: string | number | HTMLElement) => void;
}

const MotionScrollContext = createContext<MotionScrollContextValue>({
  isLenisActive: false,
  reducedMotion: false,
  isTouchDevice: false,
  scrollTo: () => {},
});

export function useMotionScroll(): MotionScrollContextValue {
  return useContext(MotionScrollContext);
}

function detectTouchPrimary(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const coarseOnly =
    window.matchMedia("(pointer: coarse)").matches &&
    !window.matchMedia("(any-pointer: fine)").matches;
  return coarse || coarseOnly;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion() ?? false;
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touchMq = window.matchMedia("(hover: none) and (pointer: coarse)");
    const syncTouch = () => {
      setIsTouchDevice(detectTouchPrimary());
    };
    const rafId = window.requestAnimationFrame(syncTouch);
    touchMq.addEventListener("change", syncTouch);

    return () => {
      window.cancelAnimationFrame(rafId);
      touchMq.removeEventListener("change", syncTouch);
    };
  }, []);

  const value = useMemo<MotionScrollContextValue>(
    () => ({
      // Lenis is intentionally disabled during Motion migration so native
      // document scrolling drives both mobile touch and desktop previews cleanly.
      isLenisActive: false,
      reducedMotion: prefersReduced,
      isTouchDevice,
      scrollTo: (target) => {
        if (typeof window === "undefined") return;
        const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";
        if (typeof target === "number") {
          window.scrollTo({ top: target, behavior });
        } else if (typeof target === "string") {
          const el = document.querySelector(target);
          el?.scrollIntoView({ behavior });
        } else {
          target.scrollIntoView({ behavior });
        }
      },
    }),
    [prefersReduced, isTouchDevice]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionScrollContext.Provider value={value}>
        {children}
      </MotionScrollContext.Provider>
    </MotionConfig>
  );
}
