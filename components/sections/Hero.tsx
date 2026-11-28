import { DecorativeImage } from "@/components/ui/DecorativeImage";
import {
  HeroMotion,
  HeroOpeningSlot,
  HeroParallaxSlot,
} from "@/components/sections/HeroMotion";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface HeroSectionProps {
  readonly config: Pick<WeddingConfig, "eventTitle" | "subtitle">;
}

export function Hero({ config }: HeroSectionProps) {
  const titleWords = config.eventTitle.trim().split(/\s+/);
  const firstLine =
    titleWords.length >= 2 ? titleWords.slice(0, 2).join(" ") : config.eventTitle;
  const secondLine =
    titleWords.length > 2 ? titleWords.slice(2).join(" ") : "";

  return (
    <HeroMotion ariaLabel={config.eventTitle}>
      {/* Z1 — Distant Temple Background (center lower horizon) */}
      <div
        data-hero-layer="bg-temple"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-[16.5%] md:bottom-[16%] lg:bottom-[16%] z-1 flex justify-center"
      >
        <HeroParallaxSlot
          layer="bgTemple"
          className="w-[104%] max-w-none md:w-[92%] lg:w-[min(78vw,1160px)] origin-[50%_72%]"
        >
          <HeroOpeningSlot
            target="bg-temple"
            className="w-full flex justify-center"
          >
            <DecorativeImage
              assetId="hero-bg-temple"
              decorative
              priority
              sizes="(max-width: 768px) 104vw, (max-width: 1280px) 92vw, 1160px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z2 — Golden Temple Arch Framing */}
      <div
        data-hero-layer="arch"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 top-0 xl:-top-6 2xl:-top-14 z-2 flex justify-center"
      >
        <HeroParallaxSlot
          layer="arch"
          className="w-[106%] max-w-none md:w-full lg:w-[min(100%,1920px)] origin-top"
        >
          <HeroOpeningSlot
            target="arch"
            className="w-full flex justify-center"
          >
            <DecorativeImage
              assetId="hero-arch"
              decorative
              priority
              sizes="(max-width: 768px) 106vw, 100vw"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z3 — Hanging Brass Lamps (inward of pillars, extending cleanly below garlands) */}
      <div
        data-hero-layer="lamp-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[7.5%] md:top-[6.5%] lg:top-[5.5%] left-[8.5%] md:left-[7.5%] lg:left-[max(7%,calc(50%-760px))] z-3 w-[13%] md:w-[9.5%] lg:w-[clamp(96px,7.2vw,136px)]"
      >
        <HeroParallaxSlot layer="lampLeft" className="w-full origin-top">
          <HeroOpeningSlot target="lamp-left" className="w-full">
            <DecorativeImage
              assetId="hero-lamp-left"
              decorative
              sizes="(max-width: 768px) 13vw, 136px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      <div
        data-hero-layer="lamp-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[7.5%] md:top-[6.5%] lg:top-[5.5%] right-[8.5%] md:right-[7.5%] lg:right-[max(7%,calc(50%-760px))] z-3 w-[13%] md:w-[9.5%] lg:w-[clamp(96px,7.2vw,136px)]"
      >
        <HeroParallaxSlot layer="lampRight" className="w-full origin-top">
          <HeroOpeningSlot target="lamp-right" className="w-full">
            <DecorativeImage
              assetId="hero-lamp-right"
              decorative
              sizes="(max-width: 768px) 13vw, 136px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z4 — Hanging Floral Garlands */}
      <div
        data-hero-layer="flower-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 left-[3%] md:left-[3%] lg:left-[max(2.5%,calc(50%-870px))] z-4 w-[28%] md:w-[20.5%] lg:w-[clamp(185px,15.5vw,275px)]"
      >
        <HeroParallaxSlot layer="flowerLeft" className="w-full origin-top-left">
          <HeroOpeningSlot target="flower-left" className="w-full">
            <DecorativeImage
              assetId="hero-flower-left"
              decorative
              sizes="(max-width: 768px) 28vw, 275px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      <div
        data-hero-layer="flower-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 right-[3%] md:right-[3%] lg:right-[max(2.5%,calc(50%-870px))] z-4 w-[27%] md:w-[20%] lg:w-[clamp(178px,14.8vw,265px)]"
      >
        <HeroParallaxSlot layer="flowerRight" className="w-full origin-top-right">
          <HeroOpeningSlot target="flower-right" className="w-full">
            <DecorativeImage
              assetId="hero-flower-right"
              decorative
              sizes="(max-width: 768px) 27vw, 265px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z10 — Central Typography & Sacred Ornaments */}
      <div
        data-hero-layer="typography"
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center px-6 pt-[26vw] md:pt-[24.5vw] lg:pt-[clamp(245px,23vw,335px)] pb-[74vw] md:pb-[34vw] lg:pb-[clamp(305px,25vw,385px)]"
      >
        <HeroParallaxSlot
          layer="typography"
          className="flex w-full flex-col items-center text-center"
        >
          <HeroOpeningSlot
            target="top-flower"
            ariaHidden
            className="decorative-layer mb-3 sm:mb-3.5 w-[7.5vw] max-w-[44px] md:w-11"
          >
            <DecorativeImage
              assetId="hero-top-flower"
              decorative
              priority
              sizes="48px"
              className="w-full"
            />
          </HeroOpeningSlot>

          <HeroOpeningSlot
            target="eyebrow"
            as="p"
            className="font-invitation-heading text-maroon text-[clamp(0.76rem,3.35vw,1.16rem)] tracking-[0.15em] sm:tracking-[0.2em] font-medium"
          >
            {config.subtitle}
          </HeroOpeningSlot>

          <HeroOpeningSlot
            target="center-line"
            ariaHidden
            className="decorative-layer my-2.5 sm:my-3 w-[clamp(108px,29vw,190px)]"
          >
            <DecorativeImage
              assetId="hero-dec-center-line"
              decorative
              sizes="190px"
              className="w-full"
            />
          </HeroOpeningSlot>

          <HeroOpeningSlot
            target="title"
            as="h1"
            className="font-invitation-script text-maroon text-[clamp(3.3rem,15.2vw,6.4rem)] leading-[0.98] font-normal px-5 pt-1.5 pb-2"
          >
            <span className="block">{firstLine}</span>
            {secondLine ? <span className="block -mt-[0.04em]">{secondLine}</span> : null}
          </HeroOpeningSlot>

          <HeroOpeningSlot
            target="dec-bottom"
            ariaHidden
            className="decorative-layer mt-1.5 sm:mt-2 w-[8.5vw] max-w-[48px] md:w-12"
          >
            <DecorativeImage
              assetId="hero-dec-bottom"
              decorative
              sizes="48px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z5 — Stone Ground Plane (anchored at hero bottom, preserving top stone ledge & embossed lotus) */}
      <div
        data-hero-layer="kalash-floor"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-0 z-5 h-[41vw] md:h-[225px] lg:h-[clamp(210px,23.5svh,275px)] flex justify-center overflow-hidden"
      >
        <HeroParallaxSlot
          layer="kalashFloor"
          className="w-[155%] max-w-none md:w-full shrink-0 origin-bottom"
        >
          <DecorativeImage
            assetId="hero-kalash-floor"
            decorative
            priority
            sizes="100vw"
            className="w-full"
          />
        </HeroParallaxSlot>
      </div>

      {/* Z6 — Foreground Banana Leaves (mid-scene height, concealing pillar bases & framing temple) */}
      <div
        data-hero-layer="leaf-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[42.5%] md:top-[44%] lg:top-[41%] left-0 z-6 w-[28.5%] md:w-[19%] lg:w-[clamp(170px,14.5vw,255px)]"
      >
        <HeroParallaxSlot layer="leafLeft" className="w-full origin-bottom-left">
          <HeroOpeningSlot target="leaf-left" className="w-full">
            <DecorativeImage
              assetId="hero-leaf-left"
              decorative
              sizes="(max-width: 768px) 28.5vw, 255px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      <div
        data-hero-layer="leaf-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[42.5%] md:top-[44%] lg:top-[41%] right-0 z-6 w-[28.5%] md:w-[19%] lg:w-[clamp(170px,14.5vw,255px)]"
      >
        <HeroParallaxSlot
          layer="leafRight"
          className="w-full origin-bottom-right"
        >
          <HeroOpeningSlot target="leaf-right" className="w-full">
            <DecorativeImage
              assetId="hero-leaf-right"
              decorative
              sizes="(max-width: 768px) 28.5vw, 255px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z7 — Sacred Kalasham Unified Foreground Composition (grounded on floor ledge) */}
      <div
        data-hero-layer="kalasham"
        className="pointer-events-none absolute inset-x-0 bottom-[11.2%] md:bottom-[12.5%] lg:bottom-[clamp(120px,13.5svh,165px)] z-7 flex justify-center"
      >
        <HeroParallaxSlot
          layer="kalasham"
          className="w-[82%] md:w-[58%] lg:w-[clamp(440px,38vw,640px)] origin-[50%_88%]"
        >
          <HeroOpeningSlot
            target="kalasham"
            className="w-full flex justify-center"
          >
            <DecorativeImage
              assetId="hero-kalasham"
              decorative={false}
              priority
              sizes="(max-width: 768px) 82vw, (max-width: 1280px) 58vw, 640px"
              className="w-full"
            />
          </HeroOpeningSlot>
        </HeroParallaxSlot>
      </div>

      {/* Z8 — Lower Corner Floral Garlands Transitioning to Couple Section */}
      <div
        data-hero-layer="bottom-dec-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-0 left-0 z-8 w-[16%] md:w-[10%] lg:w-[clamp(90px,7.5vw,138px)]"
      >
        <HeroParallaxSlot
          layer="bottomDecLeft"
          className="w-full origin-bottom-left"
        >
          <DecorativeImage
            assetId="hero-bottom-dec-left"
            decorative
            sizes="(max-width: 768px) 16vw, 138px"
            className="w-full"
          />
        </HeroParallaxSlot>
      </div>

      <div
        data-hero-layer="bottom-dec-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-0 right-0 z-8 w-[16.5%] md:w-[10.5%] lg:w-[clamp(94px,7.8vw,144px)]"
      >
        <HeroParallaxSlot
          layer="bottomDecRight"
          className="w-full origin-bottom-right"
        >
          <DecorativeImage
            assetId="hero-bottom-dec-right"
            decorative
            sizes="(max-width: 768px) 16.5vw, 144px"
            className="w-full"
          />
        </HeroParallaxSlot>
      </div>
    </HeroMotion>
  );
}
