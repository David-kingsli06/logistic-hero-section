export const FRAME_COUNT = 275;

export interface Chapter {
  id: number;
  tag: string;
  headline: string;
  body: string;
  startFrame: number;
  endFrame: number;
  /** First frame that shows the text, when the scene needs longer to settle. */
  textFrom?: number;
  /** Last frame that shows the text (defaults to endFrame). */
  textUntil?: number;
  /** Where stage buttons and menu links land: a clear frame with the text showing. */
  jumpFrame: number;
  /** Position on desktop: "upper-left", "mid-left", "mid-right" */
  desktopPosition: "upper-left" | "mid-left" | "mid-right";
  // Horizontal focal point for portrait / mobile (0 to 1)
  mobileFocalX: number;
  hasCta?: boolean;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    tag: "01 · At sea",
    headline: "Freight that arrives as planned",
    body: "KEELWAY moves containers for importers and exporters by sea, through port and by road, with one team responsible from start to finish.",
    startFrame: 1,
    endFrame: 55,
    jumpFrame: 1,
    desktopPosition: "upper-left",
    mobileFocalX: 0.42,
  },
  {
    id: 2,
    tag: "02 · Berthing",
    headline: "Ready before the ship docks",
    body: "We prepare your documents and customs filing while the vessel is still at sea, and book onward transport to match its arrival.",
    startFrame: 56,
    endFrame: 95,
    textFrom: 66, // 56-65 is a dissolve: no text
    textUntil: 92,
    jumpFrame: 80,
    desktopPosition: "upper-left",
    mobileFocalX: 0.40,
  },
  {
    id: 3,
    tag: "03 · Unloading",
    headline: "Off the ship, on to the next step",
    body: "Our port team follows every container from the crane to the yard and tells you early if anything changes.",
    startFrame: 96,
    endFrame: 190,
    textFrom: 102, // stays through the dissolve at 156-167
    textUntil: 186,
    jumpFrame: 130,
    desktopPosition: "mid-left",
    mobileFocalX: 0.45,
  },
  {
    id: 4,
    tag: "04 · Gate out",
    headline: "Collected when it is cleared",
    body: "A truck is booked against your release, so your container does not sit in the yard waiting for a ride.",
    startFrame: 191,
    endFrame: 235,
    textFrom: 197,
    textUntil: 231,
    jumpFrame: 215,
    desktopPosition: "mid-right",
    mobileFocalX: 0.50,
  },
  {
    id: 5,
    tag: "05 · On the road",
    headline: "One shipment, one point of contact",
    body: "From the port gate to your warehouse door, you deal with the same people who planned the journey.",
    startFrame: 236,
    endFrame: 275,
    jumpFrame: 255,
    desktopPosition: "mid-right",
    mobileFocalX: 0.50,
    hasCta: true,
  },
];

export interface MenuItem {
  title: string;
  chapterId?: number;
  href: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { title: "Ocean freight", chapterId: 1, href: "#ocean-freight" },
  { title: "Port handling", chapterId: 3, href: "#port-handling" },
  { title: "Road freight", chapterId: 5, href: "#road-freight" },
  { title: "Contact", href: "mailto:quotes@keelway.example" },
];

export const HARD_CUT_FRAMES = [96, 191];
export const STILL_FRAMES = [20, 80, 130, 215, 255];

export function chapterAt(frame: number): Chapter {
  return CHAPTERS.find((c) => frame >= c.startFrame && frame <= c.endFrame) ?? CHAPTERS[0];
}
