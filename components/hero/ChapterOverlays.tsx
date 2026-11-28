import { Chapter, CHAPTERS } from "@/lib/config";

interface ChapterOverlaysProps {
  currentFrame: number;
}

/*
 * Phones and portrait tablets: text sits at the bottom.
 * `wide:` (landscape, 768px up): text sits in the calm part of the footage.
 */
const LAYOUT: Record<Chapter["desktopPosition"], { box: string; title: string }> = {
  "upper-left": {
    box: "wide:left-10 wide:right-auto wide:top-24 wide:bottom-auto wide:w-[25rem] wide:xl:left-24 wide:xl:top-32 wide:xl:w-[32rem]",
    title: "wide:text-[2rem] wide:xl:text-5xl",
  },
  "mid-left": {
    box: "wide:left-8 wide:right-auto wide:top-0 wide:bottom-0 wide:my-auto wide:h-fit wide:w-[16rem] wide:xl:left-16 wide:xl:w-[18.5rem]",
    title: "wide:text-[1.75rem] wide:xl:text-4xl",
  },
  "mid-right": {
    box: "wide:left-auto wide:right-8 wide:top-0 wide:bottom-0 wide:my-auto wide:h-fit wide:w-[18.5rem] wide:xl:right-16 wide:xl:w-[23rem]",
    title: "wide:text-[1.875rem] wide:xl:text-[2.5rem]",
  },
};

export function ChapterOverlays({ currentFrame }: ChapterOverlaysProps) {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {CHAPTERS.map((chapter) => {
        const isVisible =
          currentFrame >= (chapter.textFrom ?? chapter.startFrame) &&
          currentFrame <= (chapter.textUntil ?? chapter.endFrame);
        const layout = LAYOUT[chapter.desktopPosition];
        const Heading = chapter.id === 1 ? "h1" : "h2";
        // Staggered on the way in, together and faster on the way out.
        const item = `transition-[opacity,translate] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:delay-0 ${
          isVisible ? "opacity-100 translate-y-0 duration-500" : "opacity-0 translate-y-3 duration-200 !delay-0"
        }`;

        return (
          <article
            key={chapter.id}
            data-visible={isVisible}
            className={`absolute left-6 right-6 bottom-24 ${layout.box} ${
              isVisible ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Soft scrim that fades to nothing before its own edges, so no box shows. */}
            <div
              aria-hidden="true"
              className={`absolute -inset-x-6 -top-24 -bottom-24 -z-10 pointer-events-none bg-[linear-gradient(to_top,rgba(6,26,43,0.94)_0%,rgba(6,26,43,0.84)_62%,rgba(6,26,43,0)_100%)] wide:-inset-x-32 wide:-inset-y-28 wide:bg-[radial-gradient(closest-side,rgba(6,26,43,0.86),rgba(6,26,43,0.7)_58%,rgba(6,26,43,0))] transition-opacity duration-500 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            />

            <p className={`${item} mb-2.5 font-mono text-xs font-medium tracking-[0.16em] uppercase text-[#F2B33D] [text-shadow:0_1px_6px_rgba(6,26,43,1)]`}>
              {chapter.tag}
            </p>

            <Heading
              className={`${item} delay-[60ms] max-w-lg mb-3 text-[1.75rem] ${layout.title} font-sans font-semibold leading-[1.1] tracking-tight text-balance text-[#EEF1F2] [text-shadow:0_1px_12px_rgba(6,26,43,0.6)]`}
            >
              {chapter.headline}
            </Heading>

            <p
              className={`${item} delay-[120ms] max-w-lg font-sans text-base xl:text-lg leading-relaxed text-pretty text-[#EEF1F2] [text-shadow:0_1px_8px_rgba(6,26,43,0.8)]`}
            >
              {chapter.body}
            </p>

            {chapter.hasCta && (
              <div className={`${item} delay-[180ms] mt-6`}>
                <a
                  href="mailto:quotes@keelway.example"
                  tabIndex={isVisible ? undefined : -1}
                  aria-hidden={!isVisible}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-[4px] bg-[#F2B33D] text-[#061A2B] font-sans text-sm font-semibold tracking-wide transition-[background-color,scale] duration-150 ease-out hover:bg-[#ffc65c] active:scale-[0.97]"
                >
                  <span>Request a freight quote</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
