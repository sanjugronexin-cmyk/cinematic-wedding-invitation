"use client";

import React, { useRef, type RefObject } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useViewportTier } from "@/hooks/useViewportTier";
import { getParallaxMultiplier } from "@/lib/animation-config";

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

export interface MotionParallaxLayerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly innerClassName?: string;
  readonly x?: number;
  readonly y?: number;
  readonly scaleFrom?: number;
  readonly scaleTo?: number;
  readonly transformOrigin?: string;
  readonly offset?: ScrollOffset;
  readonly disabled?: boolean;
  readonly triggerRef?: RefObject<HTMLElement | null>;
  readonly ariaHidden?: boolean;
}

export function MotionParallaxLayer({
  children,
  className = "",
  innerClassName = "",
  x = 0,
  y = 0,
  scaleFrom = 1,
  scaleTo = 1,
  transformOrigin = "50% 50%",
  offset = ["start end", "end start"],
  disabled = false,
  triggerRef,
  ariaHidden,
}: MotionParallaxLayerProps) {
  const localTriggerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const { tier } = useViewportTier();
  const multiplier = disabled || prefersReduced ? 0 : getParallaxMultiplier(tier);

  const { scrollYProgress } = useScroll({
    target: triggerRef ?? localTriggerRef,
    offset,
  });

  const targetX = x * multiplier;
  const targetY = y * multiplier;
  const targetScale = scaleFrom + (scaleTo - scaleFrom) * multiplier;

  const mvX = useTransform(scrollYProgress, [0, 1], [0, targetX]);
  const mvY = useTransform(scrollYProgress, [0, 1], [0, targetY]);
  const mvScale = useTransform(scrollYProgress, [0, 1], [scaleFrom, targetScale]);

  return (
    <div
      ref={localTriggerRef}
      className={className}
      aria-hidden={ariaHidden}
    >
      <motion.div
        data-parallax-inner
        className={innerClassName}
        style={
          disabled || prefersReduced
            ? { transformOrigin }
            : {
                transformOrigin,
                x: mvX,
                y: mvY,
                scale: mvScale,
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
