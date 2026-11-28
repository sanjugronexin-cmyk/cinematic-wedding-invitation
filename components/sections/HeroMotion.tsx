"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  getParallaxMultiplier,
  MOTION_EASE_CINEMATIC,
  sectionAnimationPresets,
  type ParallaxMotionSpec,
  type ViewportTier,
} from "@/lib/animation-config";
import { useViewportTier } from "@/hooks/useViewportTier";
import {
  detectScrollableAncestor,
  useSectionScrollProgress,
} from "@/hooks/useSectionScrollProgress";
import {
  HeroRuntimeDiagnostic,
  type HeroMotionDebugController,
  type HeroMotionMode,
  type HeroMotionTelemetry,
} from "@/components/diagnostic/HeroRuntimeDiagnostic";

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export type HeroLayerKey = keyof typeof sectionAnimationPresets.hero.layers;

export type HeroOpeningTarget =
  | "bg-temple"
  | "arch"
  | "lamp-left"
  | "lamp-right"
  | "flower-left"
  | "flower-right"
  | "leaf-left"
  | "leaf-right"
  | "kalasham"
  | "top-flower"
  | "eyebrow"
  | "center-line"
  | "title"
  | "dec-bottom";

interface HeroMotionContextValue {
  readonly scrollYProgress: MotionValue<number>;
  readonly zeroMotionValue: MotionValue<number>;
  readonly templeScale: MotionValue<number>;
  readonly templeY: MotionValue<number>;
  readonly tier: ViewportTier;
  readonly reducedMotion: boolean;
  readonly mode: HeroMotionMode;
  readonly openingKey: number;
  readonly openingSettled: boolean;
  readonly onOpeningStart: () => void;
  readonly onOpeningComplete: () => void;
}

const HeroMotionContext = createContext<HeroMotionContextValue | null>(null);

function useHeroMotionContext(): HeroMotionContextValue {
  const ctx = useContext(HeroMotionContext);
  if (!ctx) {
    throw new Error("HeroMotion slots must be rendered inside <HeroMotion>.");
  }
  return ctx;
}

export interface HeroMotionProps {
  readonly ariaLabel: string;
  readonly children: React.ReactNode;
}

export function HeroMotion({ ariaLabel, children }: HeroMotionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const controllerRef = useRef<HeroMotionDebugController | null>(null);
  const openingSettledRef = useRef(false);
  const telemetryFlagsRef = useRef({
    hydrated: false,
    reactEffectExecuted: false,
    motionMounted: false,
    motionAnimationStarted: false,
    motionAnimationCompleted: false,
    initError: null as string | null,
  });

  const prefersReduced = useReducedMotion() ?? false;
  const { tier, width } = useViewportTier();
  const [mode, setMode] = useState<HeroMotionMode>("cinematic");
  const [openingKey, setOpeningKey] = useState(0);
  const [openingSettled, setOpeningSettled] = useState(false);

  const { scrollYProgress, scrollContainerLabel } = useSectionScrollProgress({
    targetRef: heroRef,
    offset: [...sectionAnimationPresets.hero.scrollOffset],
  });

  const zeroMotionValue = useMotionValue(0);

  const multiplier = prefersReduced ? 0 : getParallaxMultiplier(tier);
  const templeSpec = sectionAnimationPresets.hero.layers.bgTemple;
  const templeTargetScale =
    mode === "temple-smoke" && !prefersReduced
      ? 1.25
      : (templeSpec.scaleFrom ?? 1) +
        ((templeSpec.scaleTo ?? 1) - (templeSpec.scaleFrom ?? 1)) * multiplier;
  const templeTargetY =
    mode === "temple-smoke" && !prefersReduced
      ? 80
      : (templeSpec.y ?? 0) * multiplier;

  const templeScale = useTransform(
    scrollYProgress,
    [0, 1],
    [templeSpec.scaleFrom ?? 1, templeTargetScale]
  );
  const templeY = useTransform(scrollYProgress, [0, 1], [0, templeTargetY]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.18 && !openingSettledRef.current) {
      openingSettledRef.current = true;
      setOpeningSettled(true);
    }
  });

  useEffect(() => {
    telemetryFlagsRef.current.hydrated = true;
    telemetryFlagsRef.current.reactEffectExecuted = true;
    telemetryFlagsRef.current.motionMounted = true;

    const rafId = window.requestAnimationFrame(() => {
      if (window.scrollY > window.innerHeight * 0.25 && !openingSettledRef.current) {
        openingSettledRef.current = true;
        setOpeningSettled(true);
      }
    });

    if (IS_DEVELOPMENT) {
      controllerRef.current = {
        getTelemetry: (): HeroMotionTelemetry => {
          const heroEl = heroRef.current;
          const templeEl = heroEl?.querySelector<HTMLElement>(
            '[data-hero-layer="bg-temple"] [data-parallax-inner]'
          );
          const detected = detectScrollableAncestor(heroEl);
          const scrollPos = detected.element
            ? Math.round(detected.element.scrollTop)
            : Math.round(window.scrollY);
          const computedTempleTransform = templeEl
            ? window.getComputedStyle(templeEl).transform
            : "missing";

          return {
            hydrated: telemetryFlagsRef.current.hydrated,
            reactEffectExecuted: telemetryFlagsRef.current.reactEffectExecuted,
            motionMounted: telemetryFlagsRef.current.motionMounted,
            motionAnimationStarted:
              telemetryFlagsRef.current.motionAnimationStarted,
            motionAnimationCompleted:
              telemetryFlagsRef.current.motionAnimationCompleted,
            heroRootFound: Boolean(heroEl),
            viewportWidth: width ?? window.innerWidth,
            responsiveBreakpoint: tier,
            reducedMotion: prefersReduced,
            actualScrollingElement: detected.label || scrollContainerLabel,
            scrollPosition: scrollPos,
            heroScrollYProgress: scrollYProgress.get(),
            backgroundTempleScale: templeScale.get(),
            backgroundTempleY: templeY.get(),
            computedTempleTransform,
            mode,
            initError: telemetryFlagsRef.current.initError,
          };
        },
        replayOpening: () => {
          openingSettledRef.current = false;
          telemetryFlagsRef.current.motionAnimationStarted = false;
          telemetryFlagsRef.current.motionAnimationCompleted = false;
          setOpeningSettled(false);
          setMode("cinematic");
          setOpeningKey((prev) => prev + 1);
        },
        runHeadingSmokeTest: () => {
          openingSettledRef.current = false;
          telemetryFlagsRef.current.motionAnimationStarted = false;
          telemetryFlagsRef.current.motionAnimationCompleted = false;
          setOpeningSettled(false);
          setMode("heading-smoke");
          setOpeningKey((prev) => prev + 1);
        },
        runTempleScrollSmokeTest: () => {
          setMode("temple-smoke");
        },
        restoreCinematic: () => {
          openingSettledRef.current = false;
          setOpeningSettled(false);
          setMode("cinematic");
        },
      };
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (IS_DEVELOPMENT) {
        controllerRef.current = null;
      }
    };
  }, [
    mode,
    prefersReduced,
    scrollContainerLabel,
    scrollYProgress,
    templeScale,
    templeY,
    tier,
    width,
  ]);

  const onOpeningStart = useCallback(() => {
    telemetryFlagsRef.current.motionAnimationStarted = true;
  }, []);

  const onOpeningComplete = useCallback(() => {
    telemetryFlagsRef.current.motionAnimationCompleted = true;
  }, []);

  const contextValue = useMemo<HeroMotionContextValue>(
    () => ({
      scrollYProgress,
      zeroMotionValue,
      templeScale,
      templeY,
      tier,
      reducedMotion: prefersReduced,
      mode,
      openingKey,
      openingSettled,
      onOpeningStart,
      onOpeningComplete,
    }),
    [
      mode,
      onOpeningComplete,
      onOpeningStart,
      openingKey,
      openingSettled,
      prefersReduced,
      scrollYProgress,
      templeScale,
      templeY,
      tier,
      zeroMotionValue,
    ]
  );

  return (
    <HeroMotionContext.Provider value={contextValue}>
      <section
        ref={heroRef}
        id="hero"
        aria-label={ariaLabel}
        className="invitation-scene relative w-full overflow-hidden min-h-[205vw] md:min-h-[clamp(900px,118svh,1120px)] lg:min-h-[clamp(860px,110svh,1120px)] flex flex-col justify-between"
        style={{
          background:
            "linear-gradient(180deg, #FBDFBC 0%, #FBE4C7 22%, #FCEAD7 44%, #FCEDDF 62%, #FBE5CA 100%)",
        }}
      >
        {children}
        {IS_DEVELOPMENT ? (
          <HeroRuntimeDiagnostic controllerRef={controllerRef} />
        ) : null}
      </section>
    </HeroMotionContext.Provider>
  );
}

export interface HeroParallaxSlotProps {
  readonly layer: HeroLayerKey;
  readonly className?: string;
  readonly children: React.ReactNode;
}

export function HeroParallaxSlot({
  layer,
  className = "",
  children,
}: HeroParallaxSlotProps) {
  const {
    scrollYProgress,
    zeroMotionValue,
    templeScale,
    templeY,
    tier,
    reducedMotion,
  } = useHeroMotionContext();

  const spec: ParallaxMotionSpec = sectionAnimationPresets.hero.layers[layer];
  const multiplier = reducedMotion ? 0 : getParallaxMultiplier(tier);

  const scaleFrom = spec.scaleFrom ?? 1;
  const scaleTo = scaleFrom + ((spec.scaleTo ?? 1) - scaleFrom) * multiplier;
  const targetX = (spec.x ?? 0) * multiplier;
  const targetY = (spec.y ?? 0) * multiplier;

  const mvX = useTransform(scrollYProgress, [0, 1], [0, targetX]);
  const mvY = useTransform(scrollYProgress, [0, 1], [0, targetY]);
  const mvScale = useTransform(scrollYProgress, [0, 1], [scaleFrom, scaleTo]);

  const isTemple = layer === "bgTemple";
  const hasScale = scaleTo !== scaleFrom || isTemple;

  return (
    <motion.div
      data-parallax-inner={layer}
      className={className}
      style={
        reducedMotion
          ? { transformOrigin: spec.transformOrigin ?? "50% 50%" }
          : {
              transformOrigin: spec.transformOrigin ?? "50% 50%",
              x: targetX !== 0 ? mvX : zeroMotionValue,
              y: isTemple ? templeY : mvY,
              ...(hasScale ? { scale: isTemple ? templeScale : mvScale } : {}),
            }
      }
    >
      {children}
    </motion.div>
  );
}

export interface HeroOpeningSlotProps {
  readonly target: HeroOpeningTarget;
  readonly as?: "div" | "h1" | "p";
  readonly className?: string;
  readonly ariaHidden?: boolean;
  readonly children: React.ReactNode;
}

export function HeroOpeningSlot({
  target,
  as = "div",
  className = "",
  ariaHidden,
  children,
}: HeroOpeningSlotProps) {
  const {
    reducedMotion,
    mode,
    openingKey,
    openingSettled,
    onOpeningStart,
    onOpeningComplete,
  } = useHeroMotionContext();

  const opening = sectionAnimationPresets.hero.opening;
  const isHeadingSmoke = mode === "heading-smoke" && target === "title";

  let initialVars: {
    opacity: number;
    x?: number;
    y?: number;
    scale?: number;
    scaleX?: number;
  };
  let duration: number;
  let delay: number;
  let ease: readonly [number, number, number, number] | "easeOut" =
    MOTION_EASE_CINEMATIC;

  if (isHeadingSmoke) {
    initialVars = { opacity: 0.15, y: 60 };
    duration = 1.5;
    delay = 0;
    ease = "easeOut";
  } else {
    switch (target) {
      case "arch":
        initialVars = {
          opacity: opening.arch.opacityFrom,
          y: opening.arch.yFrom,
        };
        duration = opening.arch.duration;
        delay = opening.arch.delay;
        break;
      case "flower-left":
      case "flower-right":
        initialVars = {
          opacity: opening.framing.opacityFrom,
          y: opening.framing.yFrom,
        };
        duration = opening.framing.duration;
        delay = opening.framing.delay;
        break;
      case "lamp-left":
      case "lamp-right":
        initialVars = {
          opacity: opening.lamps.opacityFrom,
          y: opening.lamps.yFrom,
        };
        duration = opening.lamps.duration;
        delay = opening.lamps.delay;
        break;
      case "bg-temple":
        initialVars = {
          opacity: opening.bgTemple.opacityFrom,
          scale: opening.bgTemple.scaleFrom,
          y: opening.bgTemple.yFrom,
        };
        duration = opening.bgTemple.duration;
        delay = opening.bgTemple.delay;
        break;
      case "leaf-left":
        initialVars = {
          opacity: opening.leaves.opacityFrom,
          x: -opening.leaves.xFrom,
        };
        duration = opening.leaves.duration;
        delay = opening.leaves.delay;
        break;
      case "leaf-right":
        initialVars = {
          opacity: opening.leaves.opacityFrom,
          x: opening.leaves.xFrom,
        };
        duration = opening.leaves.duration;
        delay = opening.leaves.delay;
        break;
      case "kalasham":
        initialVars = {
          opacity: opening.kalasham.opacityFrom,
          scale: opening.kalasham.scaleFrom,
          y: opening.kalasham.yFrom,
        };
        duration = opening.kalasham.duration;
        delay = opening.kalasham.delay;
        break;
      case "top-flower":
        initialVars = {
          opacity: opening.topFlower.opacityFrom,
          y: opening.topFlower.yFrom,
        };
        duration = opening.topFlower.duration;
        delay = opening.topFlower.delay;
        break;
      case "eyebrow":
        initialVars = {
          opacity: opening.eyebrow.opacityFrom,
          y: opening.eyebrow.yFrom,
        };
        duration = opening.eyebrow.duration;
        delay = opening.eyebrow.delay;
        break;
      case "center-line":
        initialVars = {
          opacity: opening.centerLine.opacityFrom,
          scaleX: opening.centerLine.scaleXFrom,
        };
        duration = opening.centerLine.duration;
        delay = opening.centerLine.delay;
        break;
      case "title":
        initialVars = {
          opacity: opening.title.opacityFrom,
          y: opening.title.yFrom,
        };
        duration = opening.title.duration;
        delay = opening.title.delay;
        break;
      case "dec-bottom":
        initialVars = {
          opacity: opening.decBottom.opacityFrom,
          y: opening.decBottom.yFrom,
        };
        duration = opening.decBottom.duration;
        delay = opening.decBottom.delay;
        break;
    }
  }

  const finalVars = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    scaleX: 1,
  };

  const transition = reducedMotion
    ? { duration: 0, delay: 0 }
    : openingSettled
      ? { duration: 0.25, delay: 0, ease: MOTION_EASE_CINEMATIC }
      : { duration, delay, ease };

  const trackLifecycle = target === "title";

  const sharedProps = {
    "data-hero-opening": target,
    "data-hero-layer":
      as === "h1" || as === "p" || target === "top-flower" || target === "center-line" || target === "dec-bottom"
        ? target
        : undefined,
    "aria-hidden": ariaHidden,
    className,
    initial: reducedMotion ? false : initialVars,
    animate: finalVars,
    transition,
    ...(trackLifecycle
      ? {
          onAnimationStart: onOpeningStart,
          onAnimationComplete: onOpeningComplete,
        }
      : {}),
  };

  if (as === "h1") {
    return (
      <motion.h1 key={openingKey} {...sharedProps}>
        {children}
      </motion.h1>
    );
  }

  if (as === "p") {
    return (
      <motion.p key={openingKey} {...sharedProps}>
        {children}
      </motion.p>
    );
  }

  return (
    <motion.div key={openingKey} {...sharedProps}>
      {children}
    </motion.div>
  );
}
