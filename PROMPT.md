# Build brief: KEELWAY, a scroll-controlled logistics hero

## Your task
Build a one-page website for KEELWAY, a fictional freight and logistics company. The hero is an
image sequence that the visitor controls by scrolling: one shipment seen from directly above,
travelling from open sea, to berth, to unloading, to the road.

Use only Next.js (App Router), TypeScript and Tailwind CSS. Add no other runtime libraries
(no GSAP, Framer Motion, Lenis or Three.js). Draw the frames on a 2D canvas.

Apply these three skills, and read each one before writing UI code:
1. Emil Design Engineering: animations and interactions.
2. Impeccable: layout, typography and spacing.
3. Taste: distinctive, polished visual design.

Read `AGENTS.md` and the relevant guides in `node_modules/next/dist/docs/` first. This Next.js
version differs from what you may remember.

## Reference implementation
`C:\Users\dkdav\Downloads\corridor_hero_section` is a finished, working site with the same
scroll behaviour. READ IT, DO NOT EDIT IT. Reuse the architecture of `components/hero/*`,
`hooks/*` and `lib/config.ts`. Do not reuse its brand, copy, colours, fonts, icon, frames,
chapter timings or light/dusk themes.

## Assets (already extracted, do not re-encode)
- `public/frames/desktop/0001.webp` to `0285.webp`, 1280x712
- `public/frames/mobile/0001.webp` to `0285.webp`, 960x534
- Set `FRAME_COUNT = 275`. NEVER load or show frames 276-285: the truck cab changes from white
  to red in them (a video generation error).

What the footage contains:

| Frames | Picture | Where the picture is calm |
|---|---|---|
| 1-55 | Loaded ship heading into port, dark navy water | Upper left |
| 56-65 | Baked-in dissolve (two ships visible) | No text may appear here |
| 66-95 | Ship alongside the quay, tug at work, teal water | Upper left |
| 96-155 | Close view of cranes over the ship, trucks on the quay | Left quarter (water) |
| 156-167 | Baked-in dissolve | Text already on screen may stay |
| 168-190 | Wider view of crane, ship and quay | Left quarter (water) |
| 191-235 | Truck leaving the container yard | Right side (parking area) |
| 236-275 | Truck on the open road | Right side (verge) |

Hard cuts happen at frames 96 and 191.

## Scroll behaviour
- A section `500svh` tall holds a sticky `100svh` viewport with the canvas.
- Scroll progress maps linearly to frames 1-275. Scrolling up plays backwards.
- Smooth with requestAnimationFrame interpolation toward the target frame; stop the loop when
  it has settled.
- Hide the two hard cuts with a short colour dip in `#061A2B`: opacity follows distance from
  frame 96 and frame 191, peaks at the cut at about 0.85, and is zero 5 frames away. It depends
  only on the current frame, so it works in both directions. Do not dip over the baked dissolves.
- Cover-fit the canvas, honour devicePixelRatio (cap it at 2), and on portrait screens use each
  chapter's `mobileFocalX`.

## Loading
- Choose the desktop or mobile set only after the viewport is known (state starts as `null`),
  so the wrong set is never downloaded.
- Load the first 30 frames, then reveal the page. At most 6 requests at once. After that, load
  the frame nearest the visitor's current position first.
- Retry a failed frame once. Success and failure must both free the request slot, so one broken
  frame can never stall the queue or the intro loader.
- While a frame is missing, draw the nearest loaded one. Redraw when a better frame arrives and
  after every resize.

## Known traps (all happened on the reference project)
- Never put `overflow-x: hidden` on `html` or `body`: it breaks `position: sticky` and the hero
  scrolls away. Use `body { overflow-x: clip; }`.
- Tailwind v4: do not centre with `-translate-y-1/2` on an element whose entrance animation also
  uses translate. Centre with `inset-y-0 my-auto h-fit`.
- A hidden call to action must not be focusable (`tabIndex={-1}`). The closed menu must be `inert`.
- Load fonts with `next/font/google`. Never copy system font files into `public/`.

## Visual direction
The footage is the hero; the interface behaves like a precise shipping instrument.
- Colours: harbour night `#061A2B`, fog white `#EEF1F2`, signal amber `#F2B33D` (taken from the
  yellow road markings; use it only for the main action, the progress indicator and focus rings),
  container rust `#C4553A` (sparingly).
- Type: Archivo for headlines (tight, confident, medium to semibold, sentence case) and for body
  text. IBM Plex Mono only for the short stage label and the progress readout. Body at least 16px.
- Light text everywhere, over a soft local gradient scrim behind the text only. No glass cards,
  no boxed panels, no full-screen darkening, no image captions.
- Corners: 4px radius throughout.

## Fixed interface
- Top left: wordmark `KEELWAY`.
- Top right: `Get a quote` button and a `Menu` button. Menu items: `Ocean freight`,
  `Port handling`, `Road freight`, `Contact`. Each of the first three scrolls to its stage;
  `Contact` opens the email link. The menu traps focus, closes on Escape and returns focus to
  its button.
- A shipment route indicator with five stops: `At sea`, `Berthing`, `Unloading`, `Gate out`,
  `On the road`. It fills as the visitor scrolls, marks the current stop (`aria-current="step"`),
  and each stop is a button that scrolls to its stage. On mobile, show a compact line with the
  current stop name.
- A `Scroll to follow the shipment` hint on the first screen that fades once scrolling starts.

## Chapters and copy (use this text exactly)

### 1. Frames 1-55, text upper left, mobileFocalX 0.42
- Label: `01 · At sea`
- Headline (the only h1): `Freight that arrives as planned`
- Body: `KEELWAY moves containers for importers and exporters by sea, through port and by road, with one team responsible from start to finish.`

### 2. Frames 56-95 (text from frame 66), upper left, mobileFocalX 0.40
- Label: `02 · Berthing`
- Headline: `Ready before the ship docks`
- Body: `We prepare your documents and customs filing while the vessel is still at sea, and book onward transport to match its arrival.`

### 3. Frames 96-190 (text from frame 102), middle left, narrow column, mobileFocalX 0.45
- Label: `03 · Unloading`
- Headline: `Off the ship, on to the next step`
- Body: `Our port team follows every container from the crane to the yard and tells you early if anything changes.`

### 4. Frames 191-235 (text from frame 197), middle right, mobileFocalX 0.50
- Label: `04 · Gate out`
- Headline: `Collected when it is cleared`
- Body: `A truck is booked against your release, so your container does not sit in the yard waiting for a ride.`

### 5. Frames 236-275, middle right, mobileFocalX 0.50, stays to the end
- Label: `05 · On the road`
- Headline: `One shipment, one point of contact`
- Body: `From the port gate to your warehouse door, you deal with the same people who planned the journey.`
- Main button: `Request a freight quote` linking to `mailto:quotes@keelway.example`
- The header `Get a quote` button uses the same link.

Do not add statistics, client logos, testimonials, certifications, prices or phone numbers.

### Section after the hero: "What we handle"
A short, calm section on `#061A2B`, so the page does not end abruptly. Three rows separated by
thin rules (not three identical cards):
- `Ocean freight`: `Full and shared containers, booked around your delivery date.`
- `Port and customs`: `Documents, clearance and container release, handled before they cause delay.`
- `Road delivery`: `Container haulage from the port gate to your warehouse.`

Then a closing line `Tell us what you are shipping.` with the `Request a freight quote` button,
and a footer: `© KEELWAY. A demonstration brand.`

## Metadata and icon
- Title: `KEELWAY | Sea, port and road freight`
- Description: `One team moving your containers by sea, through port and by road.`
- Replace the default `app/favicon.ico` and add `app/icon.svg` and `app/apple-icon.png`: a simple
  amber keel or route mark on harbour night, readable at 16px.

## Text layout
- Text must never cover the ship or the truck at 1440x900. Keep columns within the calm area
  (chapter 3 is the narrowest, about 320px).
- On screens narrower than 768px, place every chapter's text at the bottom with a bottom scrim,
  clear of the route indicator.
- Text enters with a short staggered rise and fade (ease-out, 400-600ms) and leaves faster. Use
  transitions, not keyframes, so fast scrolling in both directions stays correct.
- Buttons scale to 0.97 when pressed. Hover effects only for devices that can hover.

## Accessibility
- With `prefers-reduced-motion`, show one still per chapter (frames 20, 80, 130, 215, 255) and
  switch with a plain opacity change; no interpolation and no moving text.
- Real headings and text in the DOM; the canvas is `aria-hidden`.
- Visible focus rings, keyboard access to everything, and sufficient contrast on every frame
  where text appears.

## Verify before reporting
Run `npm run build`, then check in a real browser at 1440x900, 1024x768 and 390x844:
1. The hero stays pinned from the first frame to the last, scrolling down and back up.
2. The picture changes with scroll, and frames 276-285 are never requested.
3. Both hard cuts are softened.
4. No text appears during frames 56-65, covers the ship or truck, or overlaps the fixed interface.
5. All 275 frames load (check the network panel; the browser's performance-entry list stops at
   250 unless its buffer is enlarged).
6. Menu, route buttons, quote links and reduced-motion mode work.
7. No console errors and no horizontal scrolling.

Report what you checked, what you could not check, and any remaining problem.
