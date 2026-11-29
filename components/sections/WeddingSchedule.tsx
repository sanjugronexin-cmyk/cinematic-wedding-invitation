"use client";

import { motion } from "motion/react";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import {
  EASE_LUXURY,
  VIEWPORT_ONCE,
  useIsCompactViewport,
} from "@/lib/motion";
import type { AssetId } from "@/lib/asset-manifest";
import type { CeremonyItem, WeddingConfig } from "@/lib/wedding-config";

export interface WeddingScheduleSectionProps {
  readonly config: Pick<WeddingConfig, "scheduleIntro" | "ceremonies">;
}

const CEREMONY_ASSET_MAP: Record<CeremonyItem["id"], AssetId> = {
  muhurtham: "schedule-muhurtham",
  kalyanam: "schedule-kalyanam",
  lunch: "schedule-lunch",
};

const CEREMONY_LAYER_MAP: Record<CeremonyItem["id"], string> = {
  muhurtham: "muhurtham-card",
  kalyanam: "kalyanam-card",
  lunch: "reception-card",
};

const CEREMONY_ART_SIZE_MAP: Record<CeremonyItem["id"], string> = {
  muhurtham: "w-[74%] max-w-[185px]",
  kalyanam: "w-[78%] max-w-[195px]",
  lunch: "w-[88%] max-w-[225px]",
};

export function WeddingSchedule({ config }: WeddingScheduleSectionProps) {
  const isCompact = useIsCompactViewport();
  const cardRiseDistance = isCompact ? 28 : 40;

  return (
    <section
      id="wedding-schedule"
      aria-label="Wedding Schedule"
      className="invitation-scene relative w-full overflow-hidden min-h-[179.2vw] md:min-h-[clamp(980px,120svh,1260px)] lg:min-h-[clamp(960px,112svh,1220px)] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(180deg, #FBE5CA 0%, #FADCB3 8%, #FBE4C9 25%, #FCEEE1 50%, #FBE6CC 74%, #FBE5CA 100%)",
      }}
    >
      {/* Z1 - Atmospheric Distant Temple Gopuram (Lower Horizon) */}
      <div
        data-schedule-layer="background-temple"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-[6.8%] md:bottom-[6.5%] lg:bottom-[6%] z-1 flex justify-center"
      >
        <div className="w-[66%] md:w-[54%] lg:w-[clamp(460px,38vw,660px)] origin-bottom">
          <DecorativeImage
            assetId="schedule-bg-temple"
            decorative
            sizes="(max-width: 768px) 66vw, 660px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z2 - Atmospheric Faded Palm Trees (Left & Right Lower Horizon) */}
      <div
        data-schedule-layer="tree-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[65.5%] md:top-[64%] lg:top-[62%] left-0 z-2 w-[22.5%] md:w-[17%] lg:w-[clamp(155px,13vw,235px)]"
      >
        <div className="w-full origin-bottom-left">
          <DecorativeImage
            assetId="schedule-tree-left"
            decorative
            sizes="(max-width: 768px) 23vw, 235px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-schedule-layer="tree-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[67.5%] md:top-[66%] lg:top-[64%] right-0 z-2 w-[24.5%] md:w-[18%] lg:w-[clamp(165px,14vw,250px)]"
      >
        <div className="w-full origin-bottom-right">
          <DecorativeImage
            assetId="schedule-tree-right"
            decorative
            sizes="(max-width: 768px) 25vw, 250px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z4 - Golden Architectural Pillars & Upper Floral Arch Framing */}
      <div
        data-schedule-layer="pillar-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 left-0 z-4 w-[26.5%] md:w-[22%] lg:w-[clamp(210px,19vw,320px)]"
      >
        <div className="w-full origin-top-left">
          <DecorativeImage
            assetId="schedule-pillar-left"
            decorative
            sizes="(max-width: 768px) 27vw, 320px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-schedule-layer="pillar-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 right-0 z-4 w-[28.5%] md:w-[23.5%] lg:w-[clamp(225px,20.5vw,340px)]"
      >
        <div className="w-full origin-top-right">
          <DecorativeImage
            assetId="schedule-pillar-right"
            decorative
            sizes="(max-width: 768px) 29vw, 340px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z5 - Hanging Floral Garlands & Lit Brass Temple Lamps */}
      <div
        data-schedule-layer="hanging-lamps"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 top-0 z-5"
      >
        <div
          data-schedule-layer="upper-flowers"
          className="absolute top-0 left-[4.2%] md:left-[4%] lg:left-[clamp(48px,4.5vw,90px)] w-[15.2%] md:w-[11.5%] lg:w-[clamp(115px,9.5vw,168px)]"
        >
          <div className="w-full origin-top -scale-x-100">
            <DecorativeImage
              assetId="schedule-hanging-lamp"
              decorative
              sizes="(max-width: 768px) 16vw, 168px"
              className="w-full"
            />
          </div>
        </div>

        <div className="absolute top-0 right-[4.2%] md:right-[4%] lg:right-[clamp(48px,4.5vw,90px)] w-[15.2%] md:w-[11.5%] lg:w-[clamp(115px,9.5vw,168px)]">
          <div className="w-full origin-top">
            <DecorativeImage
              assetId="schedule-hanging-lamp"
              decorative
              sizes="(max-width: 768px) 16vw, 168px"
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Z10 - Central Heading, Narrative Intro & Three Ornamental Ceremony Cards */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-col items-center text-center pt-[10vw] md:pt-16 lg:pt-20 pb-[64vw] md:pb-[clamp(320px,34vw,440px)] lg:pb-[clamp(350px,30vw,460px)]">
        {/* Heading Block */}
        <motion.div
          data-schedule-layer="heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: EASE_LUXURY }}
          className="flex w-full flex-col items-center px-5"
        >
          <div
            aria-hidden="true"
            className="decorative-layer mb-[3.4vw] md:mb-4 w-[9.5vw] max-w-[52px] md:w-12"
          >
            <DecorativeImage
              assetId="schedule-top-flower"
              decorative
              sizes="52px"
              className="w-full"
            />
          </div>

          {/* "THE BIG DAY" flanked by horizontal text lines */}
          <div className="flex items-center justify-center gap-[2.8vw] md:gap-4">
            <div
              aria-hidden="true"
              className="decorative-layer w-[11.5vw] max-w-[74px] md:w-16 -scale-x-100"
            >
              <DecorativeImage
                assetId="schedule-text-line"
                decorative
                sizes="74px"
                className="w-full"
              />
            </div>

            <p className="font-invitation-heading text-maroon uppercase text-[clamp(0.72rem,3.2vw,1.08rem)] tracking-[0.22em] font-medium whitespace-nowrap">
              The Big Day
            </p>

            <div
              aria-hidden="true"
              className="decorative-layer w-[11.5vw] max-w-[74px] md:w-16"
            >
              <DecorativeImage
                assetId="schedule-text-line"
                decorative
                sizes="74px"
                className="w-full"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="decorative-layer my-[1.3vw] md:my-2.5 w-[31vw] max-w-[210px] md:w-48"
          >
            <DecorativeImage
              assetId="schedule-divider"
              decorative
              sizes="210px"
              className="w-full"
            />
          </div>

          <h2 className="font-invitation-script text-maroon text-[clamp(2.25rem,11.4vw,4.55rem)] leading-[1.08] font-normal px-4 pt-[0.5vw] pb-[0.8vw] md:pt-1 md:pb-2 whitespace-nowrap">
            Wedding Schedule
          </h2>

          <p className="mt-[0.8vw] md:mt-2 max-w-[82vw] md:max-w-[560px] font-invitation-body text-maroon/95 text-[clamp(0.68rem,2.75vw,1.04rem)] leading-[1.6]">
            {config.scheduleIntro}
          </p>
        </motion.div>

        {/* Chronological Three-Column Ceremony Composition (1-col graceful fallback below 360px) */}
        <ol className="mt-[6vw] min-[360px]:mt-[13vw] md:mt-20 lg:mt-24 grid w-full grid-cols-1 min-[360px]:grid-cols-3 items-start gap-y-6 gap-x-[2.2%] md:gap-x-6 lg:gap-x-9 px-[6vw] min-[360px]:px-[2.6%] md:px-10 lg:px-14">
          {config.ceremonies.map((ceremony, index) => {
            const isElevatedCenter = index === 1;
            const artId = CEREMONY_ASSET_MAP[ceremony.id];
            const layerName = CEREMONY_LAYER_MAP[ceremony.id];
            const artSizeClass = CEREMONY_ART_SIZE_MAP[ceremony.id];

            return (
              <motion.li
                key={ceremony.id}
                data-schedule-layer={layerName}
                initial={{ opacity: 0, y: cardRiseDistance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 1.05,
                  delay: index * 0.22,
                  ease: EASE_LUXURY,
                }}
                className={`mx-auto w-full max-w-[235px] min-[360px]:max-w-none md:max-w-[265px] lg:max-w-[295px] ${
                  isElevatedCenter
                    ? "min-[360px]:-mt-[11.5vw] md:-mt-12 lg:-mt-14"
                    : ""
                }`}
              >
                <article className="relative w-full aspect-[842/1314] flex flex-col items-center text-center">
                  {/* Ornamental Gold Scalloped Frame */}
                  <div
                    aria-hidden="true"
                    className="decorative-layer pointer-events-none absolute inset-0"
                  >
                    <DecorativeImage
                      assetId="schedule-frame"
                      decorative
                      sizes="(max-width: 359px) 235px, (max-width: 768px) 31vw, 295px"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Card Interior Content */}
                  <div className="relative z-1 flex h-full w-full flex-col items-center justify-between px-[6.5%] pt-[12%] pb-[8.5%]">
                    {/* Top Ceremony Illustration */}
                    <div className="flex h-[39%] w-full items-end justify-center -mt-[4%]">
                      <div className={artSizeClass}>
                        <DecorativeImage
                          assetId={artId}
                          decorative={false}
                          sizes="(max-width: 359px) 190px, (max-width: 768px) 26vw, 230px"
                          className="w-full"
                        />
                      </div>
                    </div>

                    {/* Ceremony Title, Divider, Date & Time */}
                    <div className="flex w-full flex-1 flex-col items-center justify-center pt-[2%]">
                      <h3 className="font-invitation-heading italic font-medium text-maroon text-[clamp(1.05rem,3.15vw,1.35rem)] min-[360px]:text-[clamp(0.76rem,3.1vw,1.32rem)] md:text-[1.22rem] lg:text-[1.35rem] leading-[1.15] text-balance">
                        {ceremony.title}
                      </h3>

                      <div
                        aria-hidden="true"
                        className="decorative-layer my-[5.5%] w-[60%] max-w-[120px]"
                      >
                        <DecorativeImage
                          assetId="schedule-frame-divider"
                          decorative
                          sizes="120px"
                          className="w-full"
                        />
                      </div>

                      <p className="font-invitation-body font-semibold text-maroon uppercase text-[clamp(0.7rem,2.25vw,0.88rem)] min-[360px]:text-[clamp(0.52rem,2.28vw,0.86rem)] md:text-[0.78rem] lg:text-[0.86rem] leading-[1.3] tracking-[0.01em] whitespace-nowrap">
                        {ceremony.shortDateDisplay}
                      </p>

                      <p className="mt-[2.5%] font-invitation-body text-maroon uppercase text-[clamp(0.68rem,2.15vw,0.86rem)] min-[360px]:text-[clamp(0.5rem,2.18vw,0.84rem)] md:text-[0.76rem] lg:text-[0.84rem] leading-[1.35] whitespace-nowrap">
                        {ceremony.timeDisplay}
                      </p>
                    </div>

                    {/* Bottom Interior Gold Lotus Accent */}
                    <div
                      aria-hidden="true"
                      className="decorative-layer mt-[2%] w-[20%] max-w-[34px]"
                    >
                      <DecorativeImage
                        assetId="schedule-flower"
                        decorative
                        sizes="36px"
                        className="w-full"
                      />
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>

      {/* Z5 - Stone Platform Ground Plane */}
      <div
        data-schedule-layer="stone-platform"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-0 z-5 flex justify-center overflow-hidden"
      >
        <div className="w-full origin-bottom">
          <DecorativeImage
            assetId="schedule-bottom-wall"
            decorative
            sizes="100vw"
            className="w-full"
          />
        </div>
      </div>

      {/* Z6 - Lit Standing Brass Lamp, Floral Bowl & Hibiscus Grounded on Platform */}
      <div
        data-schedule-layer="foreground-lamp"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[3.2%] md:bottom-[5%] lg:bottom-[6%] left-[19%] md:left-1/2 md:-translate-x-1/2 z-6 w-[58%] md:w-[44%] lg:w-[clamp(360px,33vw,520px)]"
      >
        <div className="w-full origin-bottom">
          <DecorativeImage
            assetId="schedule-bottom-lamp"
            decorative
            sizes="(max-width: 768px) 58vw, 520px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z7 - Lower Corner Floral Arrangements */}
      <div
        data-schedule-layer="bottom-flowers"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-0 z-7"
      >
        <div className="absolute bottom-0 left-0 w-[15.5%] md:w-[11.5%] lg:w-[clamp(110px,9.5vw,165px)]">
          <div className="w-full origin-bottom-left">
            <DecorativeImage
              assetId="schedule-bottom-flower-left"
              decorative
              sizes="(max-width: 768px) 16vw, 165px"
              className="w-full"
            />
          </div>
        </div>

        <div className="absolute bottom-0 right-0 w-[17%] md:w-[12.5%] lg:w-[clamp(120px,10.5vw,180px)]">
          <div className="w-full origin-bottom-right">
            <DecorativeImage
              assetId="schedule-bottom-flower-right"
              decorative
              sizes="(max-width: 768px) 17vw, 180px"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
