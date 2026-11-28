"use client";

import React, { useEffect, useState, type MutableRefObject } from "react";

export type HeroMotionMode = "cinematic" | "heading-smoke" | "temple-smoke";

export interface HeroMotionTelemetry {
  readonly hydrated: boolean;
  readonly reactEffectExecuted: boolean;
  readonly motionMounted: boolean;
  readonly motionAnimationStarted: boolean;
  readonly motionAnimationCompleted: boolean;
  readonly heroRootFound: boolean;
  readonly viewportWidth: number | null;
  readonly responsiveBreakpoint: string;
  readonly reducedMotion: boolean;
  readonly actualScrollingElement: string;
  readonly scrollPosition: number;
  readonly heroScrollYProgress: number;
  readonly backgroundTempleScale: number;
  readonly backgroundTempleY: number;
  readonly computedTempleTransform: string;
  readonly mode: HeroMotionMode;
  readonly initError: string | null;
}

export interface HeroMotionDebugController {
  readonly getTelemetry: () => HeroMotionTelemetry;
  readonly replayOpening: () => void;
  readonly runHeadingSmokeTest: () => void;
  readonly runTempleScrollSmokeTest: () => void;
  readonly restoreCinematic: () => void;
}

export const INITIAL_HERO_MOTION_TELEMETRY: HeroMotionTelemetry = {
  hydrated: false,
  reactEffectExecuted: false,
  motionMounted: false,
  motionAnimationStarted: false,
  motionAnimationCompleted: false,
  heroRootFound: false,
  viewportWidth: null,
  responsiveBreakpoint: "pending",
  reducedMotion: false,
  actualScrollingElement: "pending",
  scrollPosition: 0,
  heroScrollYProgress: 0,
  backgroundTempleScale: 1,
  backgroundTempleY: 0,
  computedTempleTransform: "none",
  mode: "cinematic",
  initError: null,
};

export interface HeroRuntimeDiagnosticProps {
  readonly controllerRef: MutableRefObject<HeroMotionDebugController | null>;
}

function getSummaryLabel(t: HeroMotionTelemetry): string {
  if (!t.hydrated) {
    return "Motion Debug · Pre-Hydration";
  }
  if (t.initError) {
    return "Motion Debug · ERROR";
  }
  const animState = t.motionAnimationCompleted
    ? "OPEN DONE"
    : t.motionAnimationStarted
      ? "OPEN RUN"
      : "MOUNTED";
  const pct = `${Math.round(t.heroScrollYProgress * 100)}%`;
  const modeSuffix =
    t.mode === "heading-smoke"
      ? " · H1 SMOKE"
      : t.mode === "temple-smoke"
        ? " · TEMPLE SMOKE"
        : "";
  return `Motion Debug · ${t.responsiveBreakpoint} · ${animState} · Scroll ${pct}${modeSuffix}`;
}

export function HeroRuntimeDiagnostic({
  controllerRef,
}: HeroRuntimeDiagnosticProps) {
  const [expanded, setExpanded] = useState(false);
  const [telemetry, setTelemetry] = useState<HeroMotionTelemetry>(
    INITIAL_HERO_MOTION_TELEMETRY
  );

  useEffect(() => {
    const sample = () => {
      const ctrl = controllerRef.current;
      if (ctrl) {
        setTelemetry(ctrl.getTelemetry());
      } else {
        setTelemetry((prev) => ({
          ...prev,
          hydrated: true,
          viewportWidth: window.innerWidth,
          scrollPosition: Math.round(window.scrollY),
        }));
      }
    };

    const rafId = window.requestAnimationFrame(sample);
    const intervalId = window.setInterval(sample, 200);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
    };
  }, [controllerRef]);

  return (
    <aside
      aria-label="Hero Motion Runtime Diagnostics"
      className="fixed bottom-3 right-3 z-50 max-w-[94vw] font-mono text-[11px] leading-snug text-cream"
    >
      {!expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={`rounded-md border px-3 py-1.5 shadow-lg backdrop-blur-sm ${
            telemetry.initError
              ? "border-red-300 bg-red-900/95 hover:bg-red-900"
              : "border-gold bg-maroon/95 hover:bg-maroon"
          }`}
        >
          {getSummaryLabel(telemetry)}
        </button>
      ) : (
        <div className="w-[345px] max-w-[94vw] max-h-[78svh] overflow-y-auto rounded-lg border border-gold bg-maroon/95 p-3 shadow-xl backdrop-blur-sm">
          <div className="mb-2 flex items-center justify-between border-b border-gold/40 pb-1.5">
            <span className="font-semibold text-gold-light">
              Hero Motion Diagnostics (DEV)
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="rounded border border-gold/50 px-2 py-0.5 text-[10px] hover:bg-gold/20"
            >
              Collapse
            </button>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 text-[10.5px]">
            <dt className="text-gold-light">Hydrated:</dt>
            <dd>{telemetry.hydrated ? "YES" : "NO"}</dd>

            <dt className="text-gold-light">useEffect Ran:</dt>
            <dd>{telemetry.reactEffectExecuted ? "YES" : "NO"}</dd>

            <dt className="text-gold-light">Motion Mounted:</dt>
            <dd>{telemetry.motionMounted ? "YES" : "NO"}</dd>

            <dt className="text-gold-light">Anim Started:</dt>
            <dd>{telemetry.motionAnimationStarted ? "YES" : "NO"}</dd>

            <dt className="text-gold-light">Anim Completed:</dt>
            <dd>{telemetry.motionAnimationCompleted ? "YES" : "NO"}</dd>

            <dt className="text-gold-light">Hero Root:</dt>
            <dd>{telemetry.heroRootFound ? "YES" : "NO"}</dd>

            <dt className="text-gold-light">Viewport Width:</dt>
            <dd>
              {telemetry.viewportWidth !== null
                ? `${telemetry.viewportWidth}px`
                : "pending"}
            </dd>

            <dt className="text-gold-light">Breakpoint:</dt>
            <dd>{telemetry.responsiveBreakpoint}</dd>

            <dt className="text-gold-light">Reduced Motion:</dt>
            <dd>{telemetry.reducedMotion ? "TRUE" : "FALSE"}</dd>

            <dt className="text-gold-light">Scroller:</dt>
            <dd className="break-all">{telemetry.actualScrollingElement}</dd>

            <dt className="text-gold-light">Scroll Pos:</dt>
            <dd>{telemetry.scrollPosition}px</dd>

            <dt className="text-gold-light">scrollYProgress:</dt>
            <dd>{telemetry.heroScrollYProgress.toFixed(3)}</dd>

            <dt className="text-gold-light">Temple Scale:</dt>
            <dd>{telemetry.backgroundTempleScale.toFixed(3)}</dd>

            <dt className="text-gold-light">Temple Y:</dt>
            <dd>{telemetry.backgroundTempleY.toFixed(1)}px</dd>

            <dt className="text-gold-light">Temple Xform:</dt>
            <dd className="break-all">{telemetry.computedTempleTransform}</dd>

            <dt className="text-gold-light">Mode:</dt>
            <dd>{telemetry.mode}</dd>

            <dt className="text-gold-light">Init Error:</dt>
            <dd className="break-all text-red-200">
              {telemetry.initError ?? "None"}
            </dd>
          </dl>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-gold/40 pt-2 text-[10px]">
            <button
              type="button"
              onClick={() => controllerRef.current?.replayOpening()}
              className="rounded border border-gold/60 bg-gold/15 px-2 py-1 hover:bg-gold/30"
            >
              Replay Opening
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.runHeadingSmokeTest()}
              className="rounded border border-gold/60 px-2 py-1 hover:bg-gold/20"
            >
              Heading Smoke Test
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.runTempleScrollSmokeTest()}
              className="rounded border border-gold/60 px-2 py-1 hover:bg-gold/20"
            >
              Temple Scroll Smoke
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.restoreCinematic()}
              className="rounded border border-gold/60 bg-gold/15 px-2 py-1 hover:bg-gold/30"
            >
              Restore Cinematic
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
