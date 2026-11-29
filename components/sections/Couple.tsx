"use client";

import { motion } from "motion/react";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import {
  EASE_LUXURY,
  VIEWPORT_ONCE,
  useIsCompactViewport,
} from "@/lib/motion";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface CoupleSectionProps {
  readonly config: Pick<WeddingConfig, "bride" | "groom">;
}

export function Couple({ config }: CoupleSectionProps) {
  const isCompact = useIsCompactViewport();
  const slideDistance = isCompact ? 24 : 42;
  const infoSlideDistance = isCompact ? 18 : 30;

  return (
    <section
      id="couple"
      aria-label="Meet Our Couple"
      className="invitation-scene relative w-full overflow-hidden min-h-[179vw] md:min-h-[clamp(980px,124svh,1240px)] lg:min-h-[clamp(940px,112svh,1180px)] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(180deg, #FBE5CA 0%, #FBE0BE 14%, #FBE6CC 32%, #FCEEE1 52%, #FBE3C6 82%, #FBE5CA 100%)",
      }}
    >
      {/* Z1 — Distant Watercolor Temple Scenery (Left Gopuram & Right Palms Pavilion) */}
      <div
        data-couple-layer="temple-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[20.8%] md:top-[22%] lg:top-[21%] left-0 z-1 w-[19.5%] md:w-[15%] lg:w-[clamp(145px,12vw,215px)]"
      >
        <div className="w-full origin-bottom-left">
          <DecorativeImage
            assetId="couple-temple-left"
            decorative
            sizes="(max-width: 768px) 20vw, 215px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-couple-layer="temple-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[18.2%] md:top-[19%] lg:top-[18%] right-0 z-1 w-[19.5%] md:w-[15.5%] lg:w-[clamp(150px,12.5vw,225px)]"
      >
        <div className="w-full origin-bottom-right">
          <DecorativeImage
            assetId="couple-temple-right"
            decorative
            sizes="(max-width: 768px) 20vw, 225px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z4 — Lower-Left Soft Misty Floral Cluster (tucked behind stone ledge) */}
      <div
        data-couple-layer="bottom-left-flower"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[5.2%] md:bottom-[4.5%] lg:bottom-[4%] left-0 z-4 w-[25%] md:w-[18%] lg:w-[clamp(165px,13.5vw,245px)]"
      >
        <div className="w-full origin-bottom-left">
          <DecorativeImage
            assetId="couple-bottom-left-sec"
            decorative
            sizes="(max-width: 768px) 25vw, 245px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z5 — Mid-Section Side Pink Lotus Botanicals */}
      <div
        data-couple-layer="center-left-flower"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[48.5%] md:top-[48%] lg:top-[46%] left-0 z-5 w-[13.5%] md:w-[10%] lg:w-[clamp(96px,8vw,148px)]"
      >
        <div className="w-full origin-left">
          <DecorativeImage
            assetId="couple-center-left-flower"
            decorative
            sizes="(max-width: 768px) 14vw, 148px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-couple-layer="center-right-flower"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[57%] md:top-[55%] lg:top-[52%] right-0 z-5 w-[14.5%] md:w-[11%] lg:w-[clamp(104px,8.5vw,158px)]"
      >
        <div className="w-full origin-right">
          <DecorativeImage
            assetId="couple-center-right-flower"
            decorative
            sizes="(max-width: 768px) 15vw, 158px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z6 — Hanging Lit Brass Temple Bells (Top-Right) */}
      <div
        data-couple-layer="hanging-bells"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[0.4%] right-[0.4%] md:right-[2%] lg:right-[max(2.5%,calc(50%-680px))] z-6 w-[22.5%] md:w-[15%] lg:w-[clamp(135px,11vw,200px)]"
      >
        <div className="w-full origin-top">
          <DecorativeImage
            assetId="couple-hanging-bell"
            decorative
            sizes="(max-width: 768px) 23vw, 200px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z7 — Top Silk Drape & Canopy Foliage */}
      <div
        data-couple-layer="top-left-silk"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 left-0 z-7 w-[39%] md:w-[27%] lg:w-[clamp(240px,20vw,360px)]"
      >
        <div className="w-full origin-top-left">
          <DecorativeImage
            assetId="couple-top-left-foliage-saree"
            decorative
            sizes="(max-width: 768px) 39vw, 360px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-couple-layer="right-canopy"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 right-0 z-7 w-[51%] md:w-[36%] lg:w-[clamp(310px,26vw,470px)]"
      >
        <div className="w-full origin-top-right">
          <DecorativeImage
            assetId="couple-canopy-foliage-right"
            decorative
            sizes="(max-width: 768px) 51vw, 470px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z10 — Central Editorial Header, Side-by-Side Portraits & Parent Introductions */}
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center text-center pt-[8vw] md:pt-14 lg:pt-16 pb-[37.5vw] md:pb-[clamp(290px,36vw,420px)] lg:pb-[clamp(360px,36vw,500px)]">
        {/* Top Lotus, Eyebrow, Common Divider & Section Script Title */}
        <motion.div
          data-couple-layer="header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: EASE_LUXURY }}
          className="flex w-full flex-col items-center px-4"
        >
          <div
            data-couple-layer="top-flower"
            aria-hidden="true"
            className="decorative-layer mb-[4.4vw] md:mb-4 w-[9.5vw] max-w-[52px] md:w-12"
          >
            <DecorativeImage
              assetId="couple-top-flower"
              decorative
              sizes="52px"
              className="w-full"
            />
          </div>

          <p
            data-couple-layer="eyebrow"
            className="font-invitation-heading text-maroon uppercase text-[clamp(0.72rem,3.15vw,1.05rem)] tracking-[0.21em] font-medium"
          >
            The Bride &amp; Groom
          </p>

          <div
            data-couple-layer="common-divider"
            aria-hidden="true"
            className="decorative-layer my-[1.8vw] md:my-2.5 w-[34vw] max-w-[200px] md:w-44"
          >
            <DecorativeImage
              assetId="couple-common-divider"
              decorative
              sizes="200px"
              className="w-full"
            />
          </div>

          <h2
            data-couple-layer="title"
            className="font-invitation-script text-maroon text-[clamp(2.35rem,12.2vw,4.75rem)] leading-[1.06] font-normal px-3 pt-[0.6vw] pb-[1.2vw] md:pt-1 md:pb-2 whitespace-nowrap"
          >
            Meet Our Couple
          </h2>
        </motion.div>

        {/* Portrait Stage + Hanging Filigree Pendant + Vertical Center Rule */}
        <div className="relative mt-[1.4vw] md:mt-3 w-full">
          {/* Hanging Pendant Ornament centered under "Meet Our Couple" & dipping between portraits */}
          <motion.div
            data-couple-layer="top-divider"
            aria-hidden="true"
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.0, delay: 0.16, ease: EASE_LUXURY }}
            className="decorative-layer pointer-events-none mx-auto w-[23.5vw] max-w-[140px] md:w-32 -mb-[19.8vw] md:-mb-24 relative z-12"
          >
            <div className="w-full origin-top">
              <DecorativeImage
                assetId="couple-top-divider"
                decorative
                sizes="140px"
                className="w-full"
              />
            </div>
          </motion.div>

          {/* Mandatory 2-Column Side-by-Side Portrait & Info Composition (All Viewports including 320px+) */}
          <div className="relative grid grid-cols-2 items-start gap-x-[4.4%] md:gap-x-10 lg:gap-x-14 px-[6.4%] md:px-12 lg:px-16">
            {/* Subtle Vertical Gold Divider between lower halves of the two frames */}
            <motion.div
              data-couple-layer="center-divider"
              aria-hidden="true"
              initial={{ opacity: 0, scaleY: 0.8 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 1.0, delay: 0.3, ease: EASE_LUXURY }}
              className="decorative-layer pointer-events-none absolute left-1/2 -translate-x-1/2 top-[34.5vw] md:top-[250px] lg:top-[275px] z-11 w-[4.8vw] max-w-[28px] md:w-6"
            >
              <div className="w-full origin-center">
                <DecorativeImage
                  assetId="couple-divider"
                  decorative
                  sizes="28px"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* LEFT COLUMN — THE BRIDE (reveals gently from the left) */}
            <article className="flex flex-col items-center text-center min-w-0">
              <motion.div
                data-couple-layer="bride-portrait"
                initial={{ opacity: 0, x: -slideDistance }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.15, delay: 0.14, ease: EASE_LUXURY }}
                className="w-full max-w-[300px] lg:max-w-[330px]"
              >
                <div className="w-full origin-center">
                  <DecorativeImage
                    assetId="couple-thebride"
                    decorative={false}
                    sizes="(max-width: 768px) 42vw, 330px"
                    className="w-full"
                  />
                </div>
              </motion.div>

              <motion.div
                data-couple-layer="bride-info"
                initial={{ opacity: 0, x: -infoSlideDistance }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.1, delay: 0.32, ease: EASE_LUXURY }}
                className="mt-[2.8vw] md:mt-4 flex w-[106%] flex-col items-center"
              >
                <h3 className="font-invitation-heading italic font-medium text-maroon text-[clamp(1rem,4.7vw,1.7rem)] leading-tight">
                  {config.bride.label}
                </h3>

                <div
                  aria-hidden="true"
                  className="decorative-layer my-[1.8vw] md:my-2.5 w-[28vw] max-w-[170px] md:w-36"
                >
                  <DecorativeImage
                    assetId="couple-horizontal-dec-flower"
                    decorative
                    sizes="170px"
                    className="w-full"
                  />
                </div>

                <p className="font-invitation-heading italic text-maroon/95 text-[clamp(0.64rem,2.75vw,0.98rem)] leading-snug">
                  {config.bride.relationText}
                </p>
                <p className="mt-[0.5vw] md:mt-1 font-invitation-heading font-medium text-maroon text-[clamp(0.55rem,2.35vw,0.96rem)] leading-snug md:whitespace-nowrap">
                  {config.bride.parents}
                </p>

                <div
                  aria-hidden="true"
                  className="decorative-layer mt-[2.6vw] md:mt-3.5 w-[26vw] max-w-[160px] md:w-34"
                >
                  <DecorativeImage
                    assetId="couple-horizontal-dec"
                    decorative
                    sizes="160px"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </article>

            {/* RIGHT COLUMN — THE GROOM (reveals gently from the right) */}
            <article className="flex flex-col items-center text-center min-w-0">
              <motion.div
                data-couple-layer="groom-portrait"
                initial={{ opacity: 0, x: slideDistance }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.15, delay: 0.14, ease: EASE_LUXURY }}
                className="w-full max-w-[300px] lg:max-w-[330px]"
              >
                <div className="w-full origin-center">
                  <DecorativeImage
                    assetId="couple-thegroom"
                    decorative={false}
                    sizes="(max-width: 768px) 42vw, 330px"
                    className="w-full"
                  />
                </div>
              </motion.div>

              <motion.div
                data-couple-layer="groom-info"
                initial={{ opacity: 0, x: infoSlideDistance }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.1, delay: 0.32, ease: EASE_LUXURY }}
                className="mt-[2.8vw] md:mt-4 flex w-[106%] flex-col items-center"
              >
                <h3 className="font-invitation-heading italic font-medium text-maroon text-[clamp(1rem,4.7vw,1.7rem)] leading-tight">
                  {config.groom.label}
                </h3>

                <div
                  aria-hidden="true"
                  className="decorative-layer my-[1.8vw] md:my-2.5 w-[28vw] max-w-[170px] md:w-36"
                >
                  <DecorativeImage
                    assetId="couple-horizontal-dec-flower"
                    decorative
                    sizes="170px"
                    className="w-full"
                  />
                </div>

                <p className="font-invitation-heading italic text-maroon/95 text-[clamp(0.64rem,2.75vw,0.98rem)] leading-snug">
                  {config.groom.relationText}
                </p>
                <p className="mt-[0.5vw] md:mt-1 font-invitation-heading font-medium text-maroon text-[clamp(0.55rem,2.35vw,0.96rem)] leading-snug md:whitespace-nowrap">
                  {config.groom.parents}
                </p>

                <div
                  aria-hidden="true"
                  className="decorative-layer mt-[2.6vw] md:mt-3.5 w-[26vw] max-w-[160px] md:w-34"
                >
                  <DecorativeImage
                    assetId="couple-horizontal-dec"
                    decorative
                    sizes="160px"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </article>
          </div>
        </div>
      </div>

      {/* Z8 — Unified Bottom Foreground Composition (Stone Ledge, Brass Lamp, Lotus Uruli & Maroon Silk Drape) */}
      <div
        data-couple-layer="foreground"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute inset-x-0 bottom-0 z-8 flex justify-center overflow-hidden"
      >
        <div className="w-full md:w-[min(100%,1440px)] origin-bottom">
          <DecorativeImage
            assetId="couple-bottom-sec"
            decorative
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
