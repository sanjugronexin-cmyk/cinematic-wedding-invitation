export type ViewportTier = "desktop" | "tablet" | "mobile";

export interface ParallaxMotionSpec {
  readonly x?: number;
  readonly y?: number;
  readonly scaleFrom?: number;
  readonly scaleTo?: number;
  readonly transformOrigin?: string;
}

export const BREAKPOINTS = {
  desktop: "(min-width: 1024px)",
  tablet: "(min-width: 768px) and (max-width: 1023.98px)",
  mobile: "(max-width: 767.98px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

export const MOTION_EASE_CINEMATIC: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const animationConfig = {
  desktop: {
    parallaxMultiplier: 1,
    heroZoom: 1.22,
  },
  tablet: {
    parallaxMultiplier: 0.78,
    heroZoom: 1.18,
  },
  mobile: {
    parallaxMultiplier: 0.62,
    heroZoom: 1.15,
  },
  reveal: {
    duration: 0.8,
    distance: 24,
    stagger: 0.12,
    ease: MOTION_EASE_CINEMATIC,
    viewportMargin: "-12% 0px",
  },
} as const;

export const sectionAnimationPresets = {
  hero: {
    scrollOffset: ["start start", "end 25%"] as const,
    opening: {
      arch: { duration: 0.9, delay: 0.02, opacityFrom: 0.3, yFrom: -20 },
      framing: { duration: 0.85, delay: 0.08, opacityFrom: 0.2, yFrom: -20 },
      lamps: { duration: 0.85, delay: 0.12, opacityFrom: 0.2, yFrom: -20 },
      bgTemple: {
        duration: 1.05,
        delay: 0.04,
        opacityFrom: 0.3,
        scaleFrom: 0.96,
        yFrom: 14,
      },
      leaves: { duration: 0.9, delay: 0.16, opacityFrom: 0.25, xFrom: 22 },
      kalasham: {
        duration: 0.95,
        delay: 0.18,
        opacityFrom: 0.3,
        scaleFrom: 0.96,
        yFrom: 20,
      },
      topFlower: { duration: 0.65, delay: 0.22, opacityFrom: 0.25, yFrom: 14 },
      eyebrow: { duration: 0.75, delay: 0.3, opacityFrom: 0.25, yFrom: 16 },
      centerLine: {
        duration: 0.65,
        delay: 0.38,
        opacityFrom: 0.25,
        scaleXFrom: 0.82,
      },
      title: { duration: 0.9, delay: 0.44, opacityFrom: 0.2, yFrom: 30 },
      decBottom: { duration: 0.65, delay: 0.56, opacityFrom: 0.25, yFrom: 14 },
    },
    /**
     * Calibrated base values (1x = desktop). Scaled cleanly per ViewportTier.
     * - Plane 03 (arch, flowers, lamps) shares coordinated movement so
     *   garlands and brass lamps remain attached to the golden arch.
     * - Plane 04 (kalash-floor + kalasham) scales upward from bottom-flush
     *   contact so the kalasham stays grounded on the stone ledge.
     */
    layers: {
      bgTemple: { y: 68, scaleFrom: 1, scaleTo: 1.22, transformOrigin: "50% 72%" },
      kalashFloor: {
        y: 0,
        scaleFrom: 1,
        scaleTo: 1.13,
        transformOrigin: "50% 100%",
      },
      kalasham: {
        y: -22,
        scaleFrom: 1,
        scaleTo: 1.13,
        transformOrigin: "50% 88%",
      },
      leafLeft: {
        y: -120,
        x: -48,
        scaleFrom: 1,
        scaleTo: 1.1,
        transformOrigin: "0% 75%",
      },
      leafRight: {
        y: -120,
        x: 48,
        scaleFrom: 1,
        scaleTo: 1.1,
        transformOrigin: "100% 75%",
      },
      arch: { y: -96, scaleFrom: 1, scaleTo: 1.05, transformOrigin: "50% 0%" },
      flowerLeft: { y: -96, x: -16, transformOrigin: "0% 0%" },
      flowerRight: { y: -96, x: 16, transformOrigin: "100% 0%" },
      lampLeft: { y: -92, x: -12, transformOrigin: "50% 0%" },
      lampRight: { y: -92, x: 12, transformOrigin: "50% 0%" },
      bottomDecLeft: {
        y: 0,
        x: -20,
        scaleFrom: 1,
        scaleTo: 1.12,
        transformOrigin: "0% 100%",
      },
      bottomDecRight: {
        y: 0,
        x: 20,
        scaleFrom: 1,
        scaleTo: 1.12,
        transformOrigin: "100% 100%",
      },
      typography: { y: 26, transformOrigin: "50% 50%" },
    } satisfies Record<string, ParallaxMotionSpec>,
  },
  couple: {
    portraitReveal: {
      offsetX: 40,
      duration: 0.9,
      stagger: 0.15,
      ease: MOTION_EASE_CINEMATIC,
    },
    layers: {
      templeDistant: { y: -22 },
      hangingBell: { y: -15 },
      sideFlowers: { y: -42 },
      foregroundSilk: { y: -48 },
    } satisfies Record<string, ParallaxMotionSpec>,
  },
  schedule: {
    cardReveal: {
      distanceY: 28,
      duration: 0.85,
      stagger: 0.15,
      ease: MOTION_EASE_CINEMATIC,
    },
    layers: {
      backgroundScenery: { y: -20 },
      foregroundArrangement: { y: -35 },
    } satisfies Record<string, ParallaxMotionSpec>,
  },
  gallery: {
    revealOnly: true,
    reveal: {
      distanceY: 24,
      duration: 0.8,
      stagger: 0.12,
      ease: MOTION_EASE_CINEMATIC,
    },
    silkTransition: { y: -24 },
  },
  countdownVenue: {
    revealOnly: true,
    reveal: {
      distanceY: 24,
      duration: 0.8,
      stagger: 0.1,
      ease: MOTION_EASE_CINEMATIC,
    },
  },
  closing: {
    layers: {
      leftTree: { y: -15 },
      rightTree: { y: -15 },
      topFloral: { y: -12 },
      unifiedClosingArtwork: { y: -20 },
    } satisfies Record<string, ParallaxMotionSpec>,
  },
} as const;

export function getViewportTier(width: number): ViewportTier {
  if (width >= 1024) return "desktop";
  if (width >= 768) return "tablet";
  return "mobile";
}

export function getParallaxMultiplier(tier: ViewportTier): number {
  return animationConfig[tier].parallaxMultiplier;
}
