import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Couple } from "@/components/sections/Couple";
import { WeddingSchedule } from "@/components/sections/WeddingSchedule";
import { Gallery } from "@/components/sections/Gallery";
import { CountdownVenue } from "@/components/sections/CountdownVenue";
import { Closing } from "@/components/sections/Closing";
import { weddingConfig } from "@/lib/wedding-config";

export default function Home() {
  return (
    <main className="w-full flex-1">
      <Hero
        config={{
          eventTitle: weddingConfig.eventTitle,
          subtitle: weddingConfig.subtitle,
        }}
      />
      <Couple
        config={{
          bride: weddingConfig.bride,
          groom: weddingConfig.groom,
        }}
      />
      <WeddingSchedule
        config={{
          scheduleIntro: weddingConfig.scheduleIntro,
          ceremonies: weddingConfig.ceremonies,
        }}
      />
      <Gallery
        config={{
          galleryIntro: weddingConfig.galleryIntro,
        }}
      />
      <CountdownVenue
        config={{
          timeZone: weddingConfig.timeZone,
          weddingDateTime: weddingConfig.weddingDateTime,
          venue: weddingConfig.venue,
        }}
      />
      <Closing
        config={{
          closingMessage: weddingConfig.closingMessage,
          closingSignature: weddingConfig.closingSignature,
        }}
      />

      {process.env.NODE_ENV === "development" ? (
        <div className="bg-cream/90 border-t border-gold/30 px-4 py-2 text-center text-xs text-maroon">
          Development Mode —{" "}
          <Link
            href="/foundation-check"
            className="underline decoration-gold underline-offset-4 font-medium"
          >
            Animation Foundation Diagnostic
          </Link>
        </div>
      ) : null}
    </main>
  );
}
