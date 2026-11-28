import { CHAPTERS } from "@/lib/config";

interface FixedInterfaceProps {
  activeChapterId: number;
  progress: number;
  onSelectChapter: (chapterId: number) => void;
}

export function FixedInterface({
  activeChapterId,
  progress,
  onSelectChapter,
}: FixedInterfaceProps) {
  const hasScrolled = progress > 0.02;
  const currentChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* 1. Scroll cue on first screen that fades once scrolling starts */}
      <div
        className={`absolute inset-x-0 top-24 wide:top-auto wide:bottom-20 flex flex-col items-center gap-2 pointer-events-none select-none transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          hasScrolled ? "opacity-0 translate-y-3 pointer-events-none" : "opacity-100 translate-y-0"
        }`}
      >
        <span className="text-center text-xs font-mono [text-shadow:0_1px_8px_rgba(6,26,43,1)] uppercase tracking-[0.2em] font-medium text-[#EEF1F2]/80">
          Scroll to follow the shipment
        </span>
        <div className="w-[1px] h-4 bg-[#F2B33D]/80 motion-safe:animate-pulse" />
      </div>

      {/* 2. Shipment Route Indicator with five stops */}
      {/* Desktop / Tablet (> 768px): Horizontal 5-stop instrument bar at the bottom */}
      <div className="hidden md:flex absolute inset-x-0 bottom-6 justify-center pointer-events-none">
        <nav
          aria-label="Shipment route tracker"
          className="pointer-events-auto flex items-center gap-2 lg:gap-6 px-4 lg:px-6 py-2 rounded-[4px] bg-[#061A2B]/80 backdrop-blur-md border border-[#EEF1F2]/15 shadow-lg"
        >
          {CHAPTERS.map((chapter, idx) => {
            const isActive = chapter.id === activeChapterId;
            const isCompleted = chapter.id < activeChapterId;

            return (
              <div key={chapter.id} className="flex items-center gap-2 lg:gap-6">
                <button
                  type="button"
                  onClick={() => onSelectChapter(chapter.id)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Go to stage: ${chapter.tag}`}
                  className={`group relative flex items-center gap-2 py-2 px-1 whitespace-nowrap rounded-[4px] transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D]`}
                >
                  <span
                    className={`block w-2 h-2 rounded-[2px] transition-all duration-200 ${
                      isActive
                        ? "bg-[#F2B33D] scale-125"
                        : isCompleted
                        ? "bg-[#EEF1F2]/70 group-hover:bg-[#EEF1F2]"
                        : "bg-[#EEF1F2]/25 group-hover:bg-[#EEF1F2]/50"
                    }`}
                  />
                  <span
                    className={`font-mono text-xs tracking-wider transition-colors duration-200 ${
                      isActive
                        ? "text-[#F2B33D] font-semibold"
                        : isCompleted
                        ? "text-[#EEF1F2]/80 group-hover:text-[#EEF1F2]"
                        : "text-[#EEF1F2]/65 group-hover:text-[#EEF1F2]"
                    }`}
                  >
                    {chapter.tag.split("·")[1]?.trim() || chapter.tag}
                  </span>
                </button>

                {/* Connecting track between stops */}
                {idx < CHAPTERS.length - 1 && (
                  <div className="w-4 sm:w-6 h-[1px] bg-[#EEF1F2]/15 relative overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-[#F2B33D] transition-transform duration-300 ${
                        chapter.id < activeChapterId ? "scale-x-100" : "scale-x-0"
                      }`}
                      style={{ transformOrigin: "left" }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Mobile (< 768px): Compact line with current stop name at the bottom */}
      <div className="md:hidden absolute inset-x-4 bottom-4 flex flex-col gap-2 pointer-events-auto">
        <div className="flex items-center justify-between pl-4 pr-2 py-0.5 rounded-[4px] bg-[#061A2B]/85 backdrop-blur-md border border-[#EEF1F2]/15">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-[2px] bg-[#F2B33D]" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#EEF1F2]">
              {currentChapter.tag}
            </span>
          </div>

          <div className="flex items-center">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                aria-current={chapter.id === activeChapterId ? "step" : undefined}
                aria-label={`Jump to ${chapter.tag}`}
                className="flex h-10 items-center px-1.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D] rounded-[2px]"
              >
                <span
                  className={`block h-1.5 rounded-[1px] transition-all duration-200 ${
                    chapter.id === activeChapterId
                      ? "w-4 bg-[#F2B33D]"
                      : chapter.id < activeChapterId
                      ? "w-2 bg-[#EEF1F2]/60"
                      : "w-2 bg-[#EEF1F2]/20"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
