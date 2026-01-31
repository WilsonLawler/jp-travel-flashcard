"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface TTSButtonProps {
  text: string;
  lang?: string;
  label?: string;
  className?: string;
}

export function TTSButton({
  text,
  lang = "ja-JP",
  label = "播放",
  className = "",
}: TTSButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const [hasSpeech, setHasSpeech] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setHasSpeech(typeof window !== "undefined" && !!window.speechSynthesis);
  }, []);

  const handleSpeak = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.onstart = () => setSpeaking(true);
    u.onend = u.onerror = () => setSpeaking(false);
    utteranceRef.current = u;
    synth.speak(u);
  }, [text, lang, speaking]);

  if (!hasSpeech) return null;

  return (
    <button
      type="button"
      onClick={handleSpeak}
      className={`btn-base border border-border bg-surface hover:bg-[hsl(220,15%,96%)] dark:hover:bg-[hsl(220,15%,18%)] ${className}`}
      aria-label={speaking ? "停止播放" : `${label}日文`}
      title={label}
    >
      {speaking ? "停止" : label}
    </button>
  );
}
