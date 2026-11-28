"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useScroll, type MotionValue } from "motion/react";

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

export interface UseSectionScrollProgressOptions {
  readonly targetRef: RefObject<HTMLElement | null>;
  readonly offset?: ScrollOffset;
}

export interface SectionScrollProgressResult {
  readonly scrollYProgress: MotionValue<number>;
  readonly scrollContainerLabel: string;
}

export function detectScrollableAncestor(
  startFrom: HTMLElement | null
): { element: HTMLElement | null; label: string } {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { element: null, label: "ssr" };
  }

  let node = startFrom?.parentElement ?? null;
  while (
    node &&
    node !== document.body &&
    node !== document.documentElement
  ) {
    const style = window.getComputedStyle(node);
    const oy = style.overflowY;
    if (
      (oy === "auto" || oy === "scroll" || oy === "overlay") &&
      node.scrollHeight > node.clientHeight + 2
    ) {
      return {
        element: node,
        label: `ancestor <${node.tagName.toLowerCase()}>`,
      };
    }
    node = node.parentElement;
  }

  const se = document.scrollingElement;
  return {
    element: null,
    label: se ? `document (${se.tagName.toLowerCase()})` : "window",
  };
}

export function useSectionScrollProgress({
  targetRef,
  offset = ["start start", "end 25%"],
}: UseSectionScrollProgressOptions): SectionScrollProgressResult {
  const containerRef = useRef<HTMLElement | null>(null);
  const [hasCustomContainer, setHasCustomContainer] = useState(false);
  const [scrollContainerLabel, setScrollContainerLabel] =
    useState("document (html)");

  useEffect(() => {
    const detected = detectScrollableAncestor(targetRef.current);
    containerRef.current = detected.element;
    const rafId = window.requestAnimationFrame(() => {
      setHasCustomContainer(Boolean(detected.element));
      setScrollContainerLabel(detected.label);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [targetRef]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    ...(hasCustomContainer ? { container: containerRef } : {}),
    offset,
  });

  return {
    scrollYProgress,
    scrollContainerLabel,
  };
}
