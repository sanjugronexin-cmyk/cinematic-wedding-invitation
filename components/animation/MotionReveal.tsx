"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { animationConfig, MOTION_EASE_CINEMATIC } from "@/lib/animation-config";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface MotionRevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly direction?: RevealDirection;
  readonly distance?: number;
  readonly duration?: number;
  readonly delay?: number;
  readonly staggerChildren?: number;
  readonly disabled?: boolean;
}

export function MotionReveal({
  children,
  className = "",
  direction = "up",
  distance = animationConfig.reveal.distance,
  duration = animationConfig.reveal.duration,
  delay = 0,
  disabled = false,
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const skipMotion = disabled || prefersReduced;

  const fromX =
    direction === "left"
      ? -distance
      : direction === "right"
        ? distance
        : 0;
  const fromY =
    direction === "up"
      ? distance
      : direction === "down"
        ? -distance
        : 0;

  return (
    <motion.div
      data-reveal-item
      className={className}
      initial={
        skipMotion
          ? false
          : {
              opacity: 0.25,
              x: fromX,
              y: fromY,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: skipMotion ? 0 : duration,
        delay: skipMotion ? 0 : delay,
        ease: MOTION_EASE_CINEMATIC,
      }}
    >
      {children}
    </motion.div>
  );
}

export function MotionRevealGroup({
  children,
  className = "",
  staggerChildren = animationConfig.reveal.stagger,
  delay = 0,
  disabled = false,
}: Pick<
  MotionRevealProps,
  "children" | "className" | "staggerChildren" | "delay" | "disabled"
>) {
  const prefersReduced = useReducedMotion() ?? false;
  const skipMotion = disabled || prefersReduced;

  return (
    <motion.div
      className={className}
      initial={skipMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: skipMotion ? 0 : staggerChildren,
            delayChildren: skipMotion ? 0 : delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function MotionRevealItem({
  children,
  className = "",
  direction = "up",
  distance = animationConfig.reveal.distance,
  duration = animationConfig.reveal.duration,
}: Pick<
  MotionRevealProps,
  "children" | "className" | "direction" | "distance" | "duration"
>) {
  const fromX =
    direction === "left"
      ? -distance
      : direction === "right"
        ? distance
        : 0;
  const fromY =
    direction === "up"
      ? distance
      : direction === "down"
        ? -distance
        : 0;

  return (
    <motion.div
      data-reveal-item
      className={className}
      variants={{
        hidden: { opacity: 0.25, x: fromX, y: fromY },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration,
            ease: MOTION_EASE_CINEMATIC,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
