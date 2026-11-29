"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { OpeningVideoScreen } from "./OpeningVideoScreen";
import { FloatingAudioPlayer } from "./FloatingAudioPlayer";

const VIDEO_URL = "/assets/media/intro-video.mp4";
const AUDIO_URL = "/assets/media/wedding-audio.mpeg";
const POSTER_URL = "/assets/media/intro-video-poster.jpeg";

interface InvitationEntryProps {
  children: ReactNode;
}

export function InvitationEntry({
  children,
}: InvitationEntryProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [revealed, setRevealed] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [audioStarted, setAudioStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    if (!introVisible) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow =
      document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow =
        previousHtmlOverflow;
    };
  }, [introVisible]);

  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      audio?.pause();
    };
  }, []);

  const handleOpen = useCallback(() => {
    const audio = audioRef.current;

    setAudioStarted(true);

    if (!audio) {
      setMuted(true);
      return;
    }

    audio.muted = false;
    audio.volume = 1;
    audio.loop = true;

    setMuted(false);

    audio.play().catch((error) => {
      console.warn("Background audio playback failed:", error);

      audio.muted = true;
      setMuted(true);
    });
  }, []);

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.muted || audio.paused) {
      audio.muted = false;
      setMuted(false);

      if (audio.paused) {
        audio.play().catch((error) => {
          console.warn("Audio playback failed:", error);

          audio.muted = true;
          setMuted(true);
        });
      }
    } else {
      audio.muted = true;
      setMuted(true);
    }
  }, []);

  const handleReveal = useCallback(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setRevealed(true);
  }, []);

  const handleComplete = useCallback(() => {
    setIntroVisible(false);
  }, []);

  useEffect(() => {
    if (!revealed || !introVisible) return;

    const timeout = window.setTimeout(() => {
      setIntroVisible(false);
    }, 800);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [revealed, introVisible]);

  return (
    <>
      <audio
        ref={audioRef}
        src={AUDIO_URL}
        preload="auto"
        loop
        onError={() => {
          console.warn(
            "Unable to load background audio:",
            audioRef.current?.error?.message
          );

          setMuted(true);
        }}
      />

      {revealed && children}

      {introVisible && (
        <OpeningVideoScreen
          videoUrl={VIDEO_URL}
          posterUrl={POSTER_URL || undefined}
          onOpen={handleOpen}
          onReveal={handleReveal}
          onComplete={handleComplete}
        />
      )}

      {audioStarted && (
        <FloatingAudioPlayer
          muted={muted}
          onToggle={handleToggleAudio}
        />
      )}
    </>
  );
}