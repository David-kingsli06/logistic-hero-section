"use client";

import { useState, useEffect, useCallback } from "react";
import { FRAME_COUNT, CHAPTERS } from "@/lib/config";
import { useFrameLoader } from "@/hooks/useFrameLoader";
import { CanvasEngine } from "./CanvasEngine";
import { ChapterOverlays } from "./ChapterOverlays";
import { FixedInterface } from "./FixedInterface";
import { Navigation } from "./Navigation";
import { IntroLoader } from "./IntroLoader";

export function Hero() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [activeChapterId, setActiveChapterId] = useState(1);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const {
    loadedCount,
    isInitialReady,
    progress: loaderProgress,
    getFrame,
  } = useFrameLoader(isMobile);

  const handleFrameChange = useCallback((frame: number, chapterId: number) => {
    setCurrentFrame(frame);
    setActiveChapterId(chapterId);
  }, []);

  const handleSelectChapter = useCallback((chapterId: number) => {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    const hero = document.getElementById("hero-scroll-container");
    if (!chapter || !hero) return;

    const range = hero.offsetHeight - window.innerHeight;
    const progress = (chapter.jumpFrame - 1) / (FRAME_COUNT - 1);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: hero.offsetTop + progress * range,
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  return (
    <>
      <IntroLoader progress={loaderProgress} isReady={isInitialReady} />

      <Navigation onSelectChapter={handleSelectChapter} />

      {/* 500svh scroll container with sticky 100svh viewport */}
      <section
        id="hero-scroll-container"
        className="relative w-full h-[500svh] bg-[#061A2B]"
        aria-label="KEELWAY Shipment Journey"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden select-none">
          <CanvasEngine
            onScrollProgress={setScrollProgress}
            onFrameChange={handleFrameChange}
            isInitialReady={isInitialReady}
            getFrame={getFrame}
            loadedCount={loadedCount}
          />

          <ChapterOverlays currentFrame={currentFrame} />

          <FixedInterface
            activeChapterId={activeChapterId}
            progress={scrollProgress}
            onSelectChapter={handleSelectChapter}
          />
        </div>
      </section>
    </>
  );
}
