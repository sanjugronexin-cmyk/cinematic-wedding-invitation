"use client";

import { motion } from "motion/react";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import { EASE_LUXURY, VIEWPORT_ONCE, VIEWPORT_TIGHT } from "@/lib/motion";
import type { AssetId } from "@/lib/asset-manifest";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface GallerySectionProps {
  readonly config: Pick<WeddingConfig, "galleryIntro">;
}

interface GalleryPhotoSlotConfig {
  readonly slot:
    | "center-large"
    | "upper-left"
    | "upper-right"
    | "lower-left"
    | "center-lower"
    | "lower-right";
  readonly assetId: AssetId;
  readonly layerName: string;
  readonly positionClass: string;
  readonly sizes: string;
  readonly revealDelay: number;
}

const GALLERY_PHOTO_LAYOUT: readonly GalleryPhotoSlotConfig[] = [
  {
    slot: "center-large",
    assetId: "gallery-1",
    layerName: "central-portrait",
    positionClass: "left-[30.5%] top-0 w-[39%] z-4",
    sizes: "(max-width: 768px) 39vw, 320px",
    revealDelay: 0.06,
  },
  {
    slot: "upper-left",
    assetId: "gallery-2",
    layerName: "upper-left-photo",
    positionClass: "left-[1.2%] top-[21.5%] w-[29.7%] z-3",
    sizes: "(max-width: 768px) 30vw, 245px",
    revealDelay: 0.2,
  },
  {
    slot: "upper-right",
    assetId: "gallery-3",
    layerName: "upper-right-photo",
    positionClass: "left-[70.3%] top-[22%] w-[28.2%] z-3",
    sizes: "(max-width: 768px) 28vw, 232px",
    revealDelay: 0.34,
  },
  {
    slot: "lower-left",
    assetId: "gallery-4",
    layerName: "lower-left-photo",
    positionClass: "left-[2%] top-[62.6%] w-[28%] z-3",
    sizes: "(max-width: 768px) 28vw, 230px",
    revealDelay: 0.48,
  },
  {
    slot: "lower-right",
    assetId: "gallery-6",
    layerName: "lower-right-photo",
    positionClass: "left-[69.5%] top-[62.6%] w-[27.8%] z-3",
    sizes: "(max-width: 768px) 28vw, 228px",
    revealDelay: 0.62,
  },
  {
    slot: "center-lower",
    assetId: "gallery-5",
    layerName: "lower-center-photo",
    positionClass: "left-[31.9%] top-[52.4%] w-[36.2%] z-4",
    sizes: "(max-width: 768px) 36vw, 298px",
    revealDelay: 0.74,
  },
] as const;

export function Gallery({ config }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      aria-label="Gallery"
      className="invitation-scene relative w-full overflow-hidden min-h-[178.2vw] md:min-h-[clamp(960px,118svh,1220px)] lg:min-h-[clamp(940px,110svh,1180px)] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(180deg, #FBE5CA 0%, #FADCB3 6%, #FBE0BE 18%, #FBE6CC 38%, #FCEEE1 56%, #FBE3C6 82%, #FBE5CA 100%)",
      }}
    >
      {/* Z2 — Atmospheric Faded Temple Scenery (Bottom-Left behind lower silk) */}
      <div
        data-gallery-layer="background-temple"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[1.5%] md:bottom-[2%] left-0 z-2 w-[36%] md:w-[27%] lg:w-[clamp(240px,21vw,380px)]"
      >
        <DecorativeImage
          assetId="gallery-bottom-right-temple"
          decorative
          sizes="(max-width: 768px) 36vw, 380px"
          className="w-full"
        />
      </div>

      {/* Z3 — Soft Atmospheric Upper Foliage */}
      <div
        data-gallery-layer="top-left-leaf"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[25%] md:top-[22%] left-0 z-3 w-[21.5%] md:w-[16%] lg:w-[clamp(145px,12.5vw,225px)]"
      >
        <DecorativeImage
          assetId="gallery-top-left-leaf"
          decorative
          sizes="(max-width: 768px) 22vw, 225px"
          className="w-full"
        />
      </div>

      <div
        data-gallery-layer="top-right-leaf"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[6.2%] md:top-[5.5%] right-0 z-3 w-[16.5%] md:w-[13%] lg:w-[clamp(120px,10vw,185px)]"
      >
        <DecorativeImage
          assetId="gallery-top-right-leaf"
          decorative
          sizes="(max-width: 768px) 17vw, 185px"
          className="w-full"
        />
      </div>

      {/* Z4 — Lower-Right Lotus & Foliage Accent (rises behind lower-right frame & lower silk) */}
      <div
        data-gallery-layer="bottom-flower"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[4.2%] md:bottom-[4.5%] right-0 z-4 w-[31%] md:w-[22%] lg:w-[clamp(200px,17vw,310px)]"
      >
        <DecorativeImage
          assetId="gallery-bottom-flower"
          decorative
          sizes="(max-width: 768px) 31vw, 310px"
          className="w-full"
        />
      </div>

      {/* Z5 — Upper-Left Maroon & Gold Silk Drape with Lotus Foliage */}
      <div
        data-gallery-layer="top-left-silk"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 left-0 z-5 w-[35.5%] md:w-[26%] lg:w-[clamp(235px,20vw,360px)]"
      >
        <DecorativeImage
          assetId="gallery-top-left-sareee"
          decorative
          sizes="(max-width: 768px) 36vw, 360px"
          className="w-full"
        />
      </div>

      {/* Z10 — Editorial Heading, Asymmetric 6-Photo Stage & Lower Divider */}
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center text-center pt-[4.2vw] md:pt-12 lg:pt-14 pb-[19vw] md:pb-[clamp(165px,18.5vw,330px)]">
        {/* Lotus, Eyebrow, Divider & Script Heading */}
        <motion.div
          data-gallery-layer="heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: EASE_LUXURY }}
          className="flex w-full flex-col items-center px-5"
        >
          <div className="flex w-full flex-col items-center">
            <div
              aria-hidden="true"
              className="decorative-layer mb-[2.8vw] md:mb-3.5 w-[9.5vw] max-w-[52px] md:w-12"
            >
              <DecorativeImage
                assetId="gallery-top-flower"
                decorative
                sizes="52px"
                className="w-full"
              />
            </div>

            <p className="font-invitation-heading text-maroon uppercase text-[clamp(0.72rem,3.15vw,1.06rem)] tracking-[0.22em] font-medium">
              The Memories
            </p>

            <div
              aria-hidden="true"
              className="decorative-layer my-[1.8vw] md:my-2.5 w-[34vw] max-w-[205px] md:w-44"
            >
              <DecorativeImage
                assetId="gallery-common-divider"
                decorative
                sizes="205px"
                className="w-full"
              />
            </div>

            <h2 className="font-invitation-script text-maroon text-[clamp(2.85rem,14.6vw,5.4rem)] leading-[1.06] font-normal px-5 pt-[0.5vw] pb-[1.2vw] md:pt-1 md:pb-2">
              Gallery
            </h2>
          </div>

          {/* Supporting Narrative Copy */}
          <p
            data-gallery-layer="heading-intro"
            className="mt-[0.6vw] md:mt-1.5 max-w-[68vw] md:max-w-[440px] font-invitation-body text-maroon/95 text-[clamp(0.68rem,2.9vw,1.04rem)] leading-[1.58] text-balance"
          >
            {config.galleryIntro}
          </p>
        </motion.div>

        {/* Asymmetric Six-Photograph Gallery Composition Container (Proportional Across All Viewports) */}
        <div className="relative mt-[3.2vw] md:mt-7 lg:mt-8 w-full max-w-[820px] aspect-[100/93]">
          {GALLERY_PHOTO_LAYOUT.map((item) => (
            <motion.figure
              key={item.slot}
              data-gallery-layer={item.layerName}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_TIGHT}
              transition={{
                duration: 1.1,
                delay: item.revealDelay,
                ease: EASE_LUXURY,
              }}
              className={`absolute m-0 origin-center ${item.positionClass}`}
            >
              <div className="w-full">
                <DecorativeImage
                  assetId={item.assetId}
                  decorative={false}
                  sizes={item.sizes}
                  quality={90}
                  className="w-full"
                />
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Lower Ornamental Divider */}
        <motion.div
          data-gallery-layer="bottom-divider"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.86 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.95, delay: 0.25, ease: EASE_LUXURY }}
          className="decorative-layer mt-[5.2vw] md:mt-10 w-[32vw] max-w-[235px] md:w-52"
        >
          <div className="w-full">
            <DecorativeImage
              assetId="gallery-bottom-divider"
              decorative
              sizes="235px"
              className="w-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Z6 — Lower Edge-to-Edge Maroon Silk Drape */}
      <div
        data-gallery-layer="bottom-silk"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-0 z-6 overflow-hidden"
      >
        <DecorativeImage
          assetId="gallery-saree-bottom"
          decorative
          sizes="100vw"
          className="w-full"
        />
      </div>
    </section>
  );
}
