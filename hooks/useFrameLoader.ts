"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { FRAME_COUNT } from "@/lib/config";

const INITIAL_FRAMES = Math.min(30, FRAME_COUNT);
const MAX_CONCURRENT = 6;

interface FrameLoaderState {
  loadedCount: number;
  isInitialReady: boolean;
  progress: number;
  getFrame: (index: number) => HTMLImageElement | null;
}

/**
 * Loads the image sequence with max 6 concurrent requests.
 * Loads the first 30 frames first, then prioritizes frames closest to visitor's position.
 * Retries failed frames once.
 * Always stops at FRAME_COUNT (275) - never loads 276-285.
 */
export function useFrameLoader(isMobile: boolean | null): FrameLoaderState {
  const [loadedCount, setLoadedCount] = useState(0);
  const [initialSettled, setInitialSettled] = useState(0);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const wantedRef = useRef(1);

  useEffect(() => {
    if (isMobile === null) return;

    let cancelled = false;
    let active = 0;
    let settledInitial = 0;
    const pending = new Set<number>();
    for (let i = 1; i <= FRAME_COUNT; i++) pending.add(i);
    const inFlight = new Set<HTMLImageElement>();
    const folder = isMobile ? "mobile" : "desktop";

    const nextIndex = (): number | null => {
      // First 30 frames first
      for (let i = 1; i <= INITIAL_FRAMES; i++) {
        if (pending.has(i)) return i;
      }
      // Then nearest to current scroll frame
      let best: number | null = null;
      let bestScore = Infinity;
      for (const i of pending) {
        const delta = i - wantedRef.current;
        const score = delta >= 0 ? delta : -delta * 1.5;
        if (score < bestScore) {
          best = i;
          bestScore = score;
        }
      }
      return best;
    };

    const pump = () => {
      while (!cancelled && active < MAX_CONCURRENT) {
        const index = nextIndex();
        if (index === null) return;
        pending.delete(index);
        active++;

        const img = new Image();
        inFlight.add(img);
        let attempts = 0;
        const src = `/frames/${folder}/${String(index).padStart(4, "0")}.webp`;

        const settle = (ok: boolean) => {
          if (cancelled) return;
          inFlight.delete(img);
          active--;
          if (ok) {
            cacheRef.current.set(index, img);
            setLoadedCount((n) => n + 1);
          }
          if (index <= INITIAL_FRAMES) {
            settledInitial++;
            const settled = settledInitial;
            setInitialSettled((n) => Math.max(n, settled));
          }
          pump();
        };

        img.onload = () => settle(true);
        img.onerror = () => {
          if (attempts++ < 1) {
            img.src = `${src}?retry=1`;
          } else {
            settle(false);
          }
        };
        img.src = src;
      }
    };

    pump();

    return () => {
      cancelled = true;
      for (const img of inFlight) {
        img.onload = null;
        img.onerror = null;
      }
    };
  }, [isMobile]);

  const getFrame = useCallback((target: number): HTMLImageElement | null => {
    const index = Math.max(1, Math.min(FRAME_COUNT, Math.round(target)));
    wantedRef.current = index;
    const cache = cacheRef.current;
    const exact = cache.get(index);
    if (exact) return exact;

    // Search nearest available frame
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const near = cache.get(index - offset) ?? cache.get(index + offset);
      if (near) return near;
    }
    return null;
  }, []);

  return {
    loadedCount,
    isInitialReady: initialSettled >= INITIAL_FRAMES,
    progress: Math.round((initialSettled / INITIAL_FRAMES) * 100),
    getFrame,
  };
}
