"use client";

import { useEffect, useState } from "react";

interface IntroLoaderProps {
  progress: number;
  isReady: boolean;
}

export function IntroLoader({ progress, isReady }: IntroLoaderProps) {
  const [shouldRender, setShouldRender] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    if (isReady) {
      const timer = setTimeout(() => {
        setIsRevealing(true);
      }, 300);

      const unmountTimer = setTimeout(() => {
        setShouldRender(false);
      }, 1100);

      return () => {
        clearTimeout(timer);
        clearTimeout(unmountTimer);
      };
    }
  }, [isReady]);

  if (!shouldRender) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Loading freight sequence"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#061A2B] text-[#EEF1F2] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-events-auto ${
        isRevealing
          ? "[clip-path:inset(0_0_100%_0)] pointer-events-none"
          : "[clip-path:inset(0_0_0_0)]"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Wordmark */}
        <span className="font-sans text-3xl sm:text-4xl font-semibold tracking-[0.2em] uppercase text-[#EEF1F2]">
          KEELWAY
        </span>

        {/* Stage Subtitle */}
        <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#EEF1F2]/60">
          Freight & Logistics
        </span>

        {/* Progress readout */}
        <div className="flex items-baseline gap-1 mt-4">
          <span className="font-mono text-xl font-medium text-[#F2B33D] tabular-nums">
            {progress}
          </span>
          <span className="font-mono text-xs text-[#EEF1F2]/60">%</span>
        </div>

        {/* Progress bar */}
        <div className="w-36 h-[2px] bg-[#EEF1F2]/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#F2B33D] transition-all duration-150 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
