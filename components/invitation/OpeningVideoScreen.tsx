"use client";

import { useRef, useState } from "react";

interface OpeningVideoScreenProps {
  videoUrl: string;
  posterUrl?: string;
  onOpen: () => void;
  onReveal: () => void;
  onComplete: () => void;
}

export function OpeningVideoScreen({
  videoUrl,
  posterUrl,
  onOpen,
  onReveal,
  onComplete,
}: OpeningVideoScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const openedRef = useRef(false);
  const closingRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [closing, setClosing] = useState(false);

  const finishVideo = () => {
    if (closingRef.current) return;

    closingRef.current = true;

    videoRef.current?.pause();

    onReveal();
    setClosing(true);
  };

  const handleOpen = () => {
    if (openedRef.current) return;

    openedRef.current = true;

    onOpen();
    setStarted(true);

    const video = videoRef.current;

    if (!video || video.error) {
      finishVideo();
      return;
    }

    video.muted = true;

    video.play().catch((error) => {
      console.warn("Opening video playback failed:", error);
      finishVideo();
    });
  };

  return (
    <div
      role="dialog"
      aria-label="Wedding invitation opening"
      aria-modal="true"
      onTransitionEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.propertyName === "opacity" &&
          closing
        ) {
          onComplete();
        }
      }}
      className={`
        fixed inset-0 z-[1000]
        h-[100dvh] w-full overflow-hidden
        bg-[#350710]
        transition-opacity duration-700 ease-in-out
        ${closing ? "pointer-events-none opacity-0" : "opacity-100"}
      `}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        preload="auto"
        playsInline
        muted
        disablePictureInPicture
        disableRemotePlayback
        onEnded={finishVideo}
        onError={() => {
          if (openedRef.current) {
            finishVideo();
          }
        }}
        className="
          absolute inset-0
          h-full w-full object-cover
          object-center
        "
      />

      <div
        className={`
          pointer-events-none absolute inset-0
          bg-gradient-to-b
          from-black/20 via-black/25 to-black/30
          transition-opacity duration-700
          ${started ? "opacity-0" : "opacity-100"}
        `}
      />

      {!started && (
        <div
          className="
            absolute inset-0
            flex flex-col items-center justify-center
            px-6
          "
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E4C17B]" />

            <span className="rotate-45 h-2 w-2 border border-[#E4C17B]" />

            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E4C17B]" />
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className="
              group relative isolate cursor-pointer
              min-h-14
              overflow-hidden rounded-full
              border border-[#E1BE75]
              bg-gradient-to-br
              from-[#861D35] via-[#591020] to-[#350710]
              px-9 py-4
              text-[#F9E4B1]
              shadow-[0_8px_40px_rgba(0,0,0,0.35)]
              transition-all duration-500
              hover:scale-105
              active:scale-95
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#E1BE75]
            "
          >
            <span
              className="
                pointer-events-none absolute inset-[4px]
                rounded-full border border-[#E1BE75]/30
              "
            />

            <span
              className="
                relative flex items-center justify-center
                gap-3 text-[14px] tracking-[0.12em]
                sm:text-[16px]
                [font-family:var(--font-lora)]
              "
            >
              Open Invitation

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12H19" />
                <path d="M12 5L19 12L12 19" />
              </svg>
            </span>
          </button>

          {/* <p
            className="
              mt-5 text-center
              text-[11px] tracking-[0.22em]
              text-[#F8E5BE]/90
              [font-family:var(--font-libre-baskerville)]
            "
          >
            TAP TO BEGIN
          </p> */}
        </div>
      )}

      {started && !closing && (
        <button
          type="button"
          onClick={finishVideo}
          className="
            absolute cursor-pointer
            top-[calc(20px+env(safe-area-inset-top))]
            right-[calc(16px+env(safe-area-inset-right))]
            flex min-h-11 items-center gap-2
            rounded-full border border-[#D8B76E]/80
            bg-[#4A0B18]/85
            px-5 py-2.5
            text-[12px] tracking-[0.08em]
            text-[#F5DDA4]
            backdrop-blur-md
            shadow-lg
            transition-all duration-300
            hover:bg-[#75172B]
            active:scale-95
            [font-family:var(--font-lora)]
          "
        >
          Skip Intro

          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 6L11 12L5 18" />
            <path d="M13 6L19 12L13 18" />
          </svg>
        </button>
      )}
    </div>
  );
}