"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotionScroll } from "@/components/animation/MotionProvider";
import { MotionParallaxLayer } from "@/components/animation/MotionParallaxLayer";
import {
  MotionReveal,
  MotionRevealGroup,
  MotionRevealItem,
} from "@/components/animation/MotionReveal";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useViewportTier } from "@/hooks/useViewportTier";

export function FoundationDiagnostic() {
  const { isLenisActive, reducedMotion, isTouchDevice, scrollTo } =
    useMotionScroll();
  const parallaxSceneRef = useRef<HTMLElement | null>(null);
  const { tier } = useViewportTier();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        setFontsLoaded(true);
      });
    }
  }, []);

  return (
    <div className="min-h-screen pb-32">
      <div className="sticky top-0 z-50 border-b border-gold/40 bg-cream/95 px-4 py-3 text-xs text-maroon backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 font-invitation-body">
            <span>
              <strong>Engine:</strong> Motion for React
            </span>
            <span>
              <strong>Tier:</strong> {tier}
            </span>
            <span>
              <strong>Lenis:</strong> {isLenisActive ? "Active" : "Disabled (Native Scroll)"}
            </span>
            <span>
              <strong>Touch-Primary:</strong> {isTouchDevice ? "Yes" : "No"}
            </span>
            <span>
              <strong>Reduced Motion:</strong> {reducedMotion ? "On" : "Off"}
            </span>
            <span>
              <strong>Fonts Ready:</strong> {fontsLoaded ? "Yes" : "Loading"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTo("#diag-reveals")}
              className="rounded border border-gold px-2.5 py-1 text-xs font-medium hover:bg-gold/10"
            >
              Jump to Reveals
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#diag-bottom")}
              className="rounded border border-gold px-2.5 py-1 text-xs font-medium hover:bg-gold/10"
            >
              Rapid Jump Bottom
            </button>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="rounded border border-gold px-2.5 py-1 text-xs font-medium hover:bg-gold/10"
            >
              Top
            </button>
          </div>
        </div>
      </div>

      <section className="invitation-content py-16 text-center">
        <SectionHeading
          as="h1"
          topLotusAssetId="hero-top-flower"
          eyebrow="Motion Foundation Diagnostic"
          dividerAssetId="hero-dec-center-line"
          title="A Sacred Union"
          titleVariant="hero"
          subtitle="Validates typography (Lora, MonteCarlo, Libre Baskerville), transparent WebP rendering, Motion useScroll/useTransform depth, native scrolling, and reduced-motion safeguards."
        />
      </section>

      <section
        ref={parallaxSceneRef}
        className="invitation-scene mx-auto my-8 flex min-h-[75svh] max-w-4xl flex-col items-center justify-center overflow-hidden rounded-xl border border-gold/30 bg-background-light/70 p-6"
      >
        <p className="text-eyebrow mb-4 text-maroon/80">
          2.5D Transform Parallax Verification (Motion)
        </p>
        <div className="relative flex w-full max-w-2xl flex-col items-center justify-center py-8">
          <MotionParallaxLayer
            triggerRef={parallaxSceneRef}
            y={-30}
            scaleFrom={1}
            scaleTo={1.12}
            className="w-4/5 max-w-md opacity-75"
          >
            <DecorativeImage
              assetId="hero-bg-temple"
              sizes="(max-width: 768px) 80vw, 448px"
              className="w-full"
            />
          </MotionParallaxLayer>

          <MotionParallaxLayer
            triggerRef={parallaxSceneRef}
            y={-75}
            scaleFrom={1}
            scaleTo={1.1}
            className="-mt-20 w-full max-w-lg"
          >
            <DecorativeImage
              assetId="hero-kalasham"
              decorative={false}
              sizes="(max-width: 768px) 90vw, 512px"
              className="w-full"
            />
          </MotionParallaxLayer>
        </div>
      </section>

      <section
        id="diag-reveals"
        className="invitation-content my-20 space-y-12"
      >
        <MotionReveal direction="up" className="text-center">
          <h2 className="text-section-script font-invitation-script text-maroon">
            Once-Only Scroll Reveals
          </h2>
          <p className="text-body-copy mx-auto max-w-xl text-maroon/85">
            Scroll quickly past these cards and reverse upward. Items must
            remain visible without queueing or flickering.
          </p>
        </MotionReveal>

        <MotionRevealGroup
          staggerChildren={0.12}
          className="grid gap-6 md:grid-cols-3"
        >
          <MotionRevealItem className="rounded-lg border border-gold/40 bg-cream/70 p-4 text-center">
            <DecorativeImage
              assetId="couple-thebride"
              decorative={false}
              sizes="(max-width: 768px) 80vw, 280px"
              className="mx-auto w-48"
            />
            <p className="font-invitation-heading mt-3 text-base font-medium">
              Vertical Reveal + Alpha
            </p>
          </MotionRevealItem>
          <MotionRevealItem className="rounded-lg border border-gold/40 bg-cream/70 p-4 text-center">
            <DecorativeImage
              assetId="gallery-1"
              decorative={false}
              sizes="(max-width: 768px) 80vw, 280px"
              className="mx-auto w-48"
            />
            <p className="font-invitation-heading mt-3 text-base font-medium">
              Staggered Reveal Item 2
            </p>
          </MotionRevealItem>
          <MotionRevealItem className="rounded-lg border border-gold/40 bg-cream/70 p-4 text-center">
            <DecorativeImage
              assetId="closing-with-love"
              decorative={false}
              sizes="(max-width: 768px) 80vw, 280px"
              className="mx-auto w-48"
            />
            <p className="font-invitation-heading mt-3 text-base font-medium">
              Staggered Reveal Item 3
            </p>
          </MotionRevealItem>
        </MotionRevealGroup>
      </section>

      <section id="diag-bottom" className="invitation-content py-16 text-center">
        <MotionReveal direction="up">
          <p className="text-eyebrow text-maroon/80">End of Diagnostic Route</p>
          <p className="text-body-copy mt-2 text-maroon/90">
            All passed sections resolved cleanly.
          </p>
        </MotionReveal>
      </section>
    </div>
  );
}
