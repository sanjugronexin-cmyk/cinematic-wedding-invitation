import { DecorativeImage } from "@/components/ui/DecorativeImage";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface ClosingSectionProps {
  readonly config: Pick<
    WeddingConfig,
    "closingMessage" | "closingSignature"
  >;
}

export function Closing({ config }: ClosingSectionProps) {
  return (
    <section
      id="closing"
      aria-label="Your Presence Matters to Us"
      className="invitation-scene relative w-full overflow-hidden min-h-[177.55vw] md:min-h-[clamp(920px,112svh,1180px)] lg:min-h-[clamp(960px,110svh,1220px)] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(180deg, #FBE5CA 0%, #FADCB3 8%, #FBE0BD 18%, #FBE5C9 30%, #FCEAD6 42%, #FCEEE1 54%, #FCE9D6 65%, #F7C688 78%, #FAD5A3 90%, #FBE5CA 100%)",
      }}
    >
      {/* Z2 — Atmospheric Faded Side Trees */}
      <div
        data-closing-layer="tree-left"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[21.5%] md:bottom-[23%] left-0 z-2 w-[21.5%] md:w-[15%] lg:w-[clamp(140px,12vw,210px)]"
      >
        <div data-parallax-inner className="w-full origin-bottom-left">
          <DecorativeImage
            assetId="closing-center-left-tree"
            decorative
            sizes="(max-width: 768px) 22vw, 210px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-closing-layer="tree-right"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[22%] md:bottom-[23.5%] right-0 z-2 w-[27%] md:w-[18.5%] lg:w-[clamp(170px,14.5vw,255px)]"
      >
        <div data-parallax-inner className="w-full origin-bottom-right">
          <DecorativeImage
            assetId="closing-center-right-tree"
            decorative
            sizes="(max-width: 768px) 27vw, 255px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z5 — Upper-Left Maroon Zari Silk Drape & Upper-Right Flowering Branch */}
      <div
        data-closing-layer="top-left-silk"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 left-0 z-5 w-[39%] md:w-[27%] lg:w-[clamp(250px,21vw,375px)]"
      >
        <div data-parallax-inner className="w-full origin-top-left">
          <DecorativeImage
            assetId="closing-top-left-saree"
            decorative
            sizes="(max-width: 768px) 39vw, 375px"
            className="w-full"
          />
        </div>
      </div>

      <div
        data-closing-layer="top-right-floral"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 right-0 z-5 w-[44.5%] md:w-[31%] lg:w-[clamp(285px,24vw,420px)]"
      >
        <div data-parallax-inner className="w-full origin-top-right">
          <DecorativeImage
            assetId="closing-top-right-floral"
            decorative
            sizes="(max-width: 768px) 45vw, 420px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z10 — Central Heading, Thank-You Message, Dividers & With Love Signature */}
      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center pt-[7.5vw] md:pt-14 lg:pt-16 px-5">
        {/* Step 2 Reveal Target: Lotus Ornament, "YOUR PRESENCE", "Matters to Us" */}
        <div
          data-closing-layer="heading"
          data-reveal-item
          className="flex w-full flex-col items-center"
        >
          <div
            aria-hidden="true"
            className="decorative-layer mb-[5.2vw] md:mb-6 w-[11vw] max-w-[56px] md:w-13"
          >
            <DecorativeImage
              assetId="closing-top-flower"
              decorative
              sizes="56px"
              className="w-full"
            />
          </div>

          <p className="font-invitation-heading text-maroon uppercase text-[clamp(0.72rem,3.35vw,1.1rem)] tracking-[0.26em] font-medium">
            Your Presence
          </p>

          <h2 className="mt-[2.2vw] md:mt-3 font-invitation-script text-maroon text-[clamp(2.45rem,12.2vw,4.9rem)] leading-[1.08] font-normal px-4 pt-[0.5vw] pb-[0.8vw] md:pt-1 md:pb-2">
            Matters to Us
          </h2>
        </div>

        {/* Step 3 Reveal Target: Top Ornamental Divider */}
        <div
          data-closing-layer="top-divider"
          data-reveal-item
          aria-hidden="true"
          className="decorative-layer mt-[2.6vw] md:mt-4 mb-[4.5vw] md:mb-6 w-[46vw] max-w-[260px] md:w-60"
        >
          <DecorativeImage
            assetId="closing-text-divider"
            decorative
            sizes="260px"
            className="w-full"
          />
        </div>

        {/* Step 3 Reveal Target: Thank-You Message */}
        <p
          data-closing-layer="thank-you-message"
          data-reveal-item
          className="max-w-[73vw] md:max-w-[500px] font-invitation-body text-maroon text-[clamp(0.84rem,3.8vw,1.22rem)] leading-[1.68]"
        >
          {config.closingMessage}
        </p>

        {/* Step 3 Reveal Target: Bottom Ornamental Divider */}
        <div
          data-closing-layer="bottom-divider"
          data-reveal-item
          aria-hidden="true"
          className="decorative-layer mt-[5vw] md:mt-7 mb-[4.8vw] md:mb-6 w-[46vw] max-w-[260px] md:w-60"
        >
          <DecorativeImage
            assetId="closing-text-divider"
            decorative
            sizes="260px"
            className="w-full"
          />
        </div>

        {/* Step 4 Reveal Target: Unified With Love Signature Graphic */}
        <div
          data-closing-layer="with-love"
          data-reveal-item
          className="w-[36.5vw] max-w-[220px] md:w-52 select-none"
        >
          <DecorativeImage
            assetId="closing-with-love"
            decorative={false}
            alt={config.closingSignature}
            sizes="(max-width: 768px) 37vw, 220px"
            className="w-full"
          />
        </div>
      </div>

      {/* Z4 — Unified Ceremonial Elephants, Temple Gopuram, Brass Lamps & Reflective Pond */}
      <div
        data-closing-layer="elephant-temple"
        className="relative z-4 mt-[-3.5vw] md:mt-[-28px] w-full flex justify-center overflow-hidden"
      >
        <div
          data-parallax-inner
          className="w-[106%] sm:w-full max-w-[1600px] shrink-0 origin-bottom"
        >
          <DecorativeImage
            assetId="closing-bottom-elephant-temple"
            decorative={false}
            quality={90}
            sizes="(max-width: 640px) 106vw, (max-width: 1600px) 100vw, 1600px"
            className="block w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
