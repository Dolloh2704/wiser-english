"use client";

import { useEffect, useState } from "react";
import { Headphones, Play, Square, Volume2, AlertCircle } from "lucide-react";

type ListeningPlayerProps = {
  questionId: number;
  title: string;
  script: string;
  lang?: "en-US" | "en-GB";
  playsUsed: number;
  maxPlays?: number;
  onPlayStart: () => void;
};

const WAVE_HEIGHTS = [40, 75, 55, 95, 65, 85, 45, 90, 60, 80, 50, 70];

export default function ListeningPlayer({
  questionId,
  title,
  script,
  lang = "en-US",
  playsUsed,
  maxPlays = 2,
  onPlayStart,
}: ListeningPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  const playsLeft = Math.max(0, maxPlays - playsUsed);

  // Dừng âm thanh khi chuyển câu hoặc rời khỏi trang
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [questionId]);

  const handleStop = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  const handlePlay = () => {
    if (isPlaying) {
      handleStop();
      return;
    }

    if (playsLeft <= 0) return;

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setUnsupported(true);
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = lang;
    utterance.rate = 0.92;
    utterance.pitch = 1;

    // Ưu tiên chọn giọng tiếng Anh bản xứ tự nhiên nhất có sẵn trên thiết bị
    const voices = synth.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang === lang && /Google|Microsoft|Samantha|Daniel/i.test(v.name)) ??
      voices.find((v) => v.lang === lang) ??
      voices.find((v) => v.lang.startsWith("en"));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    onPlayStart();
    setIsPlaying(true);
    synth.speak(utterance);
  };

  return (
    <div className="rounded-2xl border border-medical/25 bg-linear-to-br from-navy via-navy-light to-medical-dark p-5 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-accent uppercase">
          <Headphones className="h-4 w-4" aria-hidden="true" />
          {title}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            playsLeft > 0
              ? "bg-white/15 text-white"
              : "bg-rose-500/25 text-rose-200"
          }`}
        >
          Lượt nghe còn lại: {playsLeft}/{maxPlays}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handlePlay}
          disabled={!isPlaying && playsLeft <= 0}
          className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold transition-all disabled:cursor-not-allowed disabled:opacity-45 ${
            isPlaying
              ? "bg-rose-500 text-white hover:bg-rose-600"
              : "bg-accent text-navy shadow-md shadow-accent/30 hover:bg-white"
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              Dừng phát
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              {playsLeft > 0 ? "Phát đoạn hội thoại" : "Đã hết lượt nghe"}
            </>
          )}
        </button>

        {/* Thanh sóng âm & trạng thái */}
        <div className="flex flex-1 items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
          <Volume2
            className={`h-5 w-5 shrink-0 ${
              isPlaying ? "text-accent" : "text-slate-300"
            }`}
            aria-hidden="true"
          />

          <div
            aria-hidden="true"
            className="flex h-7 flex-1 items-end gap-1"
          >
            {WAVE_HEIGHTS.map((height, idx) => (
              <span
                key={idx}
                style={{
                  height: isPlaying ? `${height}%` : "25%",
                  transitionDelay: `${idx * 35}ms`,
                }}
                className={`w-1.5 flex-1 rounded-full transition-all duration-300 ${
                  isPlaying ? "animate-pulse bg-accent" : "bg-white/30"
                }`}
              />
            ))}
          </div>

          <span className="shrink-0 text-xs font-semibold text-slate-200">
            {isPlaying
              ? "Đang phát..."
              : playsLeft === 0
                ? "Hết lượt"
                : lang === "en-GB"
                  ? "Giọng Anh (UK)"
                  : "Giọng Mỹ (US)"}
          </span>
        </div>
      </div>

      {unsupported && (
        <p className="mt-3 flex items-center gap-2 rounded-xl bg-rose-500/20 px-3.5 py-2 text-xs text-rose-100">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          Trình duyệt hiện tại chưa hỗ trợ phát giọng nói Web Speech API. Bạn có
          thể chuyển sang Chrome/Edge hoặc xem transcript ở phần giải thích sau
          khi nộp bài.
        </p>
      )}
    </div>
  );
}
