import { Hero } from "@/components/hero/Hero";

export default function Home() {
  return (
    <main className="w-full flex flex-col bg-[#061A2B]">
      {/* Hero section */}
      <Hero />

      {/* Section after the hero: "What we handle"
          A short, calm section on #061A2B, so the page does not end abruptly.
          Three rows separated by thin rules (not three identical cards).
      */}
      <section
        id="what-we-handle"
        className="relative w-full bg-[#061A2B] text-[#EEF1F2] px-6 md:px-16 lg:px-24 py-24 sm:py-32 border-t border-[#EEF1F2]/10 z-20"
        aria-labelledby="what-we-handle-heading"
      >
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="mb-14 sm:mb-16">
            <h2
              id="what-we-handle-heading"
              className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#EEF1F2]"
            >
              What we handle
            </h2>
          </div>

          {/* Three rows separated by thin rules */}
          <div className="divide-y divide-[#EEF1F2]/10 border-y border-[#EEF1F2]/10">
            {/* Row 1: Ocean freight */}
            <div id="ocean-freight" className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-baseline">
              <div className="md:col-span-4 flex items-baseline gap-3">
                <h3 className="font-sans text-xl sm:text-2xl font-medium text-[#EEF1F2]">
                  Ocean freight
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="font-sans text-base sm:text-lg text-[#EEF1F2]/80 leading-relaxed max-w-2xl">
                  Full and shared containers, booked around your delivery date.
                </p>
              </div>
            </div>

            {/* Row 2: Port and customs */}
            <div id="port-handling" className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-baseline">
              <div className="md:col-span-4 flex items-baseline gap-3">
                <h3 className="font-sans text-xl sm:text-2xl font-medium text-[#EEF1F2]">
                  Port and customs
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="font-sans text-base sm:text-lg text-[#EEF1F2]/80 leading-relaxed max-w-2xl">
                  Documents, clearance and container release, handled before they cause delay.
                </p>
              </div>
            </div>

            {/* Row 3: Road delivery */}
            <div id="road-freight" className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-baseline">
              <div className="md:col-span-4 flex items-baseline gap-3">
                <h3 className="font-sans text-xl sm:text-2xl font-medium text-[#EEF1F2]">
                  Road delivery
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="font-sans text-base sm:text-lg text-[#EEF1F2]/80 leading-relaxed max-w-2xl">
                  Container haulage from the port gate to your warehouse.
                </p>
              </div>
            </div>
          </div>

          {/* Closing line & CTA */}
          <div className="mt-16 sm:mt-24 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-sans text-xl sm:text-2xl md:text-3xl font-medium text-[#EEF1F2]">
                Tell us what you are shipping.
              </p>
            </div>
            <div>
              <a
                href="mailto:quotes@keelway.example"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[4px] bg-[#F2B33D] text-[#061A2B] font-sans text-sm font-semibold tracking-wide transition-all duration-200 hover:bg-[#ffc65c] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B33D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061A2B]"
              >
                <span>Request a freight quote</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-20 sm:mt-28 pt-8 border-t border-[#EEF1F2]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-[#EEF1F2]/70">
            <p>© KEELWAY. A demonstration brand.</p>
          </footer>
        </div>
      </section>
    </main>
  );
}
