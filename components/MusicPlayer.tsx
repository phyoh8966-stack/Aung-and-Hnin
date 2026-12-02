"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const unlockAndPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          removeListeners();
        })
        .catch(() => {
          // Browser autoplay policy waiting for user interaction
        });
    };

    const removeListeners = () => {
      window.removeEventListener("pointerdown", unlockAndPlay);
      window.removeEventListener("touchstart", unlockAndPlay);
      window.removeEventListener("keydown", unlockAndPlay);
    };

    // 1. စဖွင့်ချင်း အလိုအလျောက် ဖွင့်ကြည့်မည်
    unlockAndPlay();

    // 2. Browser က ပိတ်ထားပါက စခရင်ပေါ် တစ်ချက်ထိလိုက်တာနဲ့ တန်းပွင့်မည်
    window.addEventListener("pointerdown", unlockAndPlay, { passive: true });
    window.addEventListener("touchstart", unlockAndPlay, { passive: true });
    window.addEventListener("keydown", unlockAndPlay);

    return () => {
      removeListeners();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio play error:", err));
    }
  };

  return (
    <>
      <audio
        id="bg-audio"
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#FCF9F2]/95 px-4 py-2.5 text-xs font-medium text-stone-800 shadow-lg backdrop-blur-sm transition hover:scale-105 hover:border-[#D4AF37]"
      >
        <span>{isPlaying ? "Playing song" : "Tap to play our song"}</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AF37] text-white">
          {isPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </span>
      </button>
    </>
  );
}