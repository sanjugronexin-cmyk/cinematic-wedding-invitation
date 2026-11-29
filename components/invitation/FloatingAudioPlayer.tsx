"use client";

interface FloatingAudioPlayerProps {
  muted: boolean;
  onToggle: () => void;
}

export function FloatingAudioPlayer({
  muted,
  onToggle,
}: FloatingAudioPlayerProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={muted ? "Unmute music" : "Mute music"}
      aria-pressed={muted}
      title={muted ? "Unmute music" : "Mute music"}
      className="
        fixed z-[1100] cursor-pointer
        bottom-[calc(20px+env(safe-area-inset-bottom))]
        right-[calc(16px+env(safe-area-inset-right))]
        flex h-10 w-10 items-center justify-center
        rounded-full
        border border-[#D8B76E]
        bg-gradient-to-br from-[#861D35] via-[#591020] to-[#350710]
        text-[#F5DDA4]
        shadow-[0_4px_24px_rgba(65,5,20,0.35)]
        transition-all duration-300
        hover:scale-105
        active:scale-90
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#D8B76E]
      "
    >
      {!muted && (
        <span
          className="
            pointer-events-none absolute inset-[-5px]
            rounded-full border border-[#D8B76E]/50
            animate-pulse motion-reduce:animate-none
          "
        />
      )}

      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 5L6 9H3V15H6L11 19V5Z" />

        {muted ? (
          <>
            <path d="M16 9L22 15" />
            <path d="M22 9L16 15" />
          </>
        ) : (
          <>
            <path d="M15 8.5C17 10.5 17 13.5 15 15.5" />
            <path d="M18 5.5C21.5 9 21.5 15 18 18.5" />
          </>
        )}
      </svg>
    </button>
  );
}