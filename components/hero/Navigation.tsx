"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MENU_ITEMS } from "@/lib/config";

interface NavigationProps {
  onSelectChapter: (chapterId: number) => void;
}

export function Navigation({ onSelectChapter }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // Once the footage has gone, the header needs its own background.
  useEffect(() => {
    const check = () => {
      const hero = document.getElementById("hero-scroll-container");
      setIsPastHero(!!hero && hero.getBoundingClientRect().bottom < 96);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      if (e.key === "Tab" && isOpen && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        const first = modalRef.current?.querySelector<HTMLElement>("a, button");
        first?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const handleMenuItemClick = (chapterId: number) => {
    setIsOpen(false);
    // Unlock scrolling before moving; the effect would only do it after this call.
    document.body.style.removeProperty("overflow");
    menuButtonRef.current?.focus({ preventScroll: true });
    onSelectChapter(chapterId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-10 xl:px-16 pointer-events-none transition-[background-color,padding] duration-300 ${
          isPastHero ? "bg-[#061A2B] py-3" : "bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="pointer-events-auto">
          <Link
            href="/"
            aria-label="KEELWAY Homepage"
            className="font-sans text-base sm:text-2xl font-bold tracking-[0.16em] uppercase text-[#EEF1F2] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D] rounded-[4px]"
          >
            KEELWAY
          </Link>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <a
            href="mailto:quotes@keelway.example"
            className="inline-flex h-10 items-center whitespace-nowrap px-3 sm:px-4 rounded-[4px] bg-[#F2B33D] text-[#061A2B] font-sans text-xs uppercase tracking-[0.04em] sm:tracking-[0.12em] font-semibold transition-all duration-200 hover:bg-[#ffc65c] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061A2B]"
          >
            Get a quote
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-controls="fullscreen-menu"
            aria-label="Open navigation menu"
            className="h-10 px-3 sm:px-4 rounded-[4px] bg-[#061A2B]/70 border border-[#EEF1F2]/20 text-[#EEF1F2] backdrop-blur-md text-xs uppercase tracking-[0.14em] font-medium transition-all duration-200 hover:bg-[#061A2B]/90 hover:border-[#EEF1F2]/40 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D]"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Fullscreen focus-trapped menu */}
      <div
        id="fullscreen-menu"
        inert={!isOpen}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#061A2B] text-[#EEF1F2] p-8 md:p-16 lg:p-24 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isOpen
            ? "opacity-100 pointer-events-auto scale-100"
            : "opacity-0 pointer-events-none scale-[0.98]"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-sans text-xl sm:text-2xl font-bold tracking-[0.16em] uppercase text-[#EEF1F2]">
            KEELWAY
          </span>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="px-4 py-2 rounded-[4px] border border-[#EEF1F2]/30 text-xs uppercase tracking-[0.14em] text-[#EEF1F2] hover:bg-[#EEF1F2]/10 transition-colors duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D]"
          >
            Close
          </button>
        </div>

        <nav className="my-auto">
          <ul className="flex flex-col gap-5 sm:gap-6 md:gap-8">
            {MENU_ITEMS.map((item) => (
              <li key={item.title} className="overflow-hidden">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (item.chapterId) {
                        e.preventDefault();
                        handleMenuItemClick(item.chapterId);
                      } else {
                        setIsOpen(false);
                      }
                    }}
                    className="font-sans text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#EEF1F2] hover:text-[#F2B33D] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D] rounded-[4px]"
                  >
                    {item.title}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 text-xs text-[#EEF1F2]/60 font-sans tracking-wide border-t border-[#EEF1F2]/10 pt-6">
          <div>
            <a
              href="mailto:quotes@keelway.example"
              className="text-[#F2B33D] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F2B33D]"
            >
              quotes@keelway.example
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
