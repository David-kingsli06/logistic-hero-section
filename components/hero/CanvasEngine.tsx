"use client";

import { useEffect, useRef, useCallback } from "react";
import { FRAME_COUNT, HARD_CUT_FRAMES, STILL_FRAMES, chapterAt } from "@/lib/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CanvasEngineProps {
  onScrollProgress: (progress: number) => void;
  /** Reports the frame actually on screen, so text never runs ahead of the picture. */
  onFrameChange: (frame: number, chapterId: number) => void;
  isInitialReady: boolean;
  getFrame: (index: number) => HTMLImageElement | null;
  loadedCount: number;
}

/**
 * Calculates color dip opacity in harbour night (#061A2B) across the two hard cuts:
 * Frame 96 and Frame 191.
 * Peaks at the cut at about 0.85, and reaches 0 when distance >= 5 frames.
 */
function calculateCutDip(frame: number): number {
  let maxOpacity = 0;
  const RADIUS = 5;
  for (const cut of HARD_CUT_FRAMES) {
    const dist = Math.abs(frame - cut);
    if (dist < RADIUS) {
      const factor = 1 - dist / RADIUS;
      const op = factor * 0.85;
      if (op > maxOpacity) maxOpacity = op;
    }
  }
  return maxOpacity;
}

export function CanvasEngine({
  onScrollProgress,
  onFrameChange,
  isInitialReady,
  getFrame,
  loadedCount,
}: CanvasEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const targetFrameRef = useRef(1);
  const currentFrameRef = useRef(1);
  const lastDrawnRef = useRef("");
  const lastTimestampRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const drawFrame = useCallback(
    (frameIndex: number, dipOpacity = 0) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const img = getFrame(frameIndex);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        lastDrawnRef.current = "";
      }

      const key = `${img.src}|${pixelWidth}x${pixelHeight}|${dipOpacity.toFixed(3)}`;
      if (lastDrawnRef.current === key) return;
      lastDrawnRef.current = key;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Natural dimensions of webp frames
      const imgWidth = img.naturalWidth || 1280;
      const imgHeight = img.naturalHeight || 712;
      const imgAspect = imgWidth / imgHeight;
      const canvasAspect = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      const activeChapter = chapterAt(frameIndex);

      if (canvasAspect > imgAspect) {
        drawWidth = width;
        drawHeight = width / imgAspect;
        offsetY = (height - drawHeight) * 0.5;
      } else {
        drawHeight = height;
        drawWidth = height * imgAspect;
        // On portrait / mobile screens, use chapter's mobileFocalX
        const focalX = canvasAspect < 1 ? activeChapter.mobileFocalX : 0.5;
        offsetX = (width - drawWidth) * focalX;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

      // Colour dip for hard cuts: #061A2B (rgb: 6, 26, 43)
      if (dipOpacity > 0.001) {
        ctx.fillStyle = `rgba(6, 26, 43, ${dipOpacity})`;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.restore();
    },
    [getFrame]
  );

  const showStill = useCallback(() => {
    const chapter = chapterAt(targetFrameRef.current);
    const still = STILL_FRAMES[chapter.id - 1];
    const changed = currentFrameRef.current !== still;
    currentFrameRef.current = still;
    drawFrame(still, 0);
    onFrameChange(still, chapter.id);
    if (changed) {
      canvasRef.current?.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 300, easing: "ease" });
    }
  }, [drawFrame, onFrameChange]);

  const showCurrent = useCallback(() => {
    const frame = Math.round(currentFrameRef.current);
    drawFrame(frame, calculateCutDip(currentFrameRef.current));
    onFrameChange(frame, chapterAt(frame).id);
  }, [drawFrame, onFrameChange]);

  useEffect(() => {
    const renderLoop = (timestamp: number) => {
      const previous = lastTimestampRef.current ?? timestamp - 1000 / 60;
      const dt = Math.min(Math.max((timestamp - previous) / 1000, 0), 0.1);
      lastTimestampRef.current = timestamp;

      // Smooth interpolation toward the target frame.
      const ease = 1 - Math.pow(1 - 0.12, dt * 60);
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * ease;
      const settled = Math.abs(targetFrameRef.current - currentFrameRef.current) < 0.05;
      if (settled) currentFrameRef.current = targetFrameRef.current;

      showCurrent();
      animationFrameRef.current = settled ? null : requestAnimationFrame(renderLoop);
    };

    const stopLoop = () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    };

    const handleScroll = () => {
      const hero = document.getElementById("hero-scroll-container");
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      const range = hero.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / (range || 1)));
      targetFrameRef.current = Math.round(progress * (FRAME_COUNT - 1)) + 1;
      onScrollProgress(progress);

      if (prefersReducedMotion) {
        showStill();
        return;
      }

      // Off screen: go straight to the right frame so a fast scroll cannot leave it stale.
      if (rect.bottom <= 0) {
        stopLoop();
        currentFrameRef.current = targetFrameRef.current;
        showCurrent();
        return;
      }

      if (!animationFrameRef.current) {
        lastTimestampRef.current = null;
        animationFrameRef.current = requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      stopLoop();
    };
  }, [onScrollProgress, prefersReducedMotion, showCurrent, showStill]);

  // Redraw when new frames arrive.
  useEffect(() => {
    if (animationFrameRef.current) return;
    if (prefersReducedMotion) showStill();
    else showCurrent();
  }, [loadedCount, isInitialReady, prefersReducedMotion, showCurrent, showStill]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      aria-hidden="true"
    />
  );
}
