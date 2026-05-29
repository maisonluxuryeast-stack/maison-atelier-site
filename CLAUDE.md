# HOLLOWAY & VALE — Project Brief for Claude Code

You are continuing work on **Holloway & Vale Architecture**, a fictional luxury architecture firm website built as a portfolio prototype for **Maison Atelier**, a premium web design agency.

This is not a tutorial project. This prototype represents a **$90,000 engagement**. The quality bar is: a reviewer should be able to point to a specific moment on at least **five different pages** where they think *"I haven't seen that before, and it's beautiful."* If you cannot identify five such moments before declaring work complete, keep going.

---

## 1. CURRENT STATE OF THE CODEBASE

A working foundation exists across seven pages. Read every file before changing anything. The design system is established and should not be re-litigated — the variables, fonts, and easing are committed decisions. Build on them.

```
/holloway-vale/
  index.html      — Three hero variants + switcher, signature work, manifesto, press, journal teaser, CTA
  work.html       — 14 fictional projects, FLIP-animated filterable asymmetric grid
  project.html    — The Tradd Street House deep-dive (floorplan + before/after + gallery)
  studio.html     — Philosophy, principals, team, locations, firm timeline
  process.html    — Seven-phase scroll timeline + four engagement model cards
  journal.html    — 8 article cards + full "Patience of Limestone" article view
  inquiry.html    — Three tabs: Estimator, Sensibility Quiz, Contact
  /css/main.css
  /js/main.js, estimator.js, quiz.js, floorplan.js
```

**Start every session by running through the site in a browser. Find what's weak before opening an editor.**

---

## 2. THE BRAND — INTERNALIZE THIS BEFORE TOUCHING COPY

**Name:** Holloway & Vale Architecture (short: H&V)
**Founded:** 2009 · Charleston, SC flagship + Aspen, CO studio
**Practice:** Luxury residential, boutique hospitality, select commercial
**Principals:** Margaret Holloway, AIA (Design) · Theodore Vale, AIA (Managing)
**Tagline:** *"Architecture of consequence."*

**Voice:** Restrained, confident, intellectual. Reads like the back cover of a Phaidon monograph.
**Sentence test:** If a phrase could appear on a SaaS landing page, rewrite it.
**Forbidden vocabulary:** transform, elevate, unlock, synergy, leverage, journey, experience-as-noun, exclamation marks (ever).

---

## 3. DESIGN SYSTEM (LOCKED — DO NOT DEVIATE)

```css
--oxblood-deep: #4A1C1C   /* primary accent */
--oxblood-rich: #6B2828   /* hover */
--bone:         #F2EDE4   /* dominant bg, >80% of surface */
--bone-shadow:  #E5DDD0   /* section delineation */
--ink:          #1A1715   /* primary text */
--ink-soft:     #3D3530   /* secondary text */
--brass:        #A8845C   /* tertiary accent — USE SPARINGLY (2-3 per page max) */
--stone:        #9B9088   /* dividers, captions */
```

**Usage discipline:**
- One oxblood accent per viewport maximum
- Brass appears 2-3 times per page max (thin underlines, dots, small details)
- Never gradient between palette colors
- Never place oxblood and brass adjacent to each other

**Type:** Fraunces (display, with SOFT axis) · Inter (body) · JetBrains Mono (eyebrows/captions, all-caps, 0.15-0.18em tracking)

**Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` — universal. No bounce. No `ease-out-back`. No spring physics.

---

## 4. WHAT'S LIKELY WEAK — START HERE

Audit these honestly. The foundation works but several areas need an editorial second pass.

**Photography curation.** Unsplash sources were chosen for prototype speed, not architectural fidelity. Walk every page and replace any image that reads as:
- Generic glass-box modernism
- Hotel-marketing-stock aesthetic
- A real recognizable building (we don't want clients thinking they're seeing someone else's work)
- People in hard hats / handshakes / smiling-at-camera
- Mid-century furniture as focal point

Search terms that work: *Charleston single house · Southern garden · limestone interior · plaster walls · stone fireplace · timber frame mountain · Aspen residence · architectural detail · arched doorway · oak floor.*

**The floorplan SVG (project.html).** The existing plan is structurally readable but architecturally thin. A real $90K deliverable would render the Tradd Street House plan with proper wall thickness conventions (double-line walls in oxblood), door swings drawn correctly (quarter-arc), millwork hatching in dining and library, a stair indicated, a fireplace footprint, and considered furniture-as-dashed-line. Make this look like a sheet from a CD set, not a Figma sketch.

**The principal portraits (studio.html).** The current stock portraits read as LinkedIn headshots. Either commission them via image generation directives or, better, replace with editorial *non-face* alternatives — a hand sketching at a drafting table, a figure walking through their own building, a desk in shaft of light. Architects in this tier rarely smile at the camera.

**Hero 01 — the blueprint reveal.** The SVG plan that draws in is generic. Make it specifically *legible as the Tradd Street House plan* — same rooms, same proportions as the project page floorplan. Then the cinematic photograph beneath should be the same house. The whole sequence then has narrative coherence: "you are seeing the same building twice."

**The kinetic type cycle (Hero 03).** Currently cycles through three phrases. Test the timing — 3s may be too fast to read in italic Fraunces at that size. Consider 4–4.5s with a 600ms cross-fade, not a hard cut.

**Reveal animations.** `.reveal` classes are applied on many elements but the IntersectionObserver only fires the first time. Verify nothing remains invisible due to scroll-direction issues. Spot-check on mobile in particular.

**Mobile breakpoints.** The brief required testing at 375 · 414 · 768 · 1024 · 1280 · 1440 · 1920. The CSS targets several breakpoints but real device testing has not been done. Open Chrome DevTools and walk every page at every breakpoint. The asymmetric grids in particular need attention.

**Process page progress track.** The fixed left progress dots may not align cleanly with phase scroll positions. Test scroll behavior. The mobile fallback (hide pinning, vertical scroll) needs verification.

**Estimator dynamic output.** The math is calibrated but verify edge cases. Heirloom finish + multi-structure + Aspen + restoration should produce eye-watering numbers (~$1.2M+ fee, $40M+ construction). Refined + interior + Charleston + under-5k should produce restrained numbers (~$200K fee, $2-3M construction). If the gradient feels wrong, adjust multipliers in `js/estimator.js`.

---

## 5. WORKING METHOD

**One page at a time.** Don't fan out across files. Open `project.html` in the browser, identify the three weakest moments, fix those, move on.

**Read before you write.** Every page extends the same design system. Before adding a component, check if a similar one already exists in `main.css` — there are conventions for eyebrows, section headers, page heads, buttons, reveals, image clips, that should be reused.

**Test in a live server.** `python3 -m http.server 8000` from the project root. The site is vanilla HTML/CSS/JS; it does not need a build step. If you find yourself reaching for npm, stop.

**No frameworks.** No React, no Tailwind, no Vue. Vanilla JS preferred. GSAP is permitted only if it materially simplifies the process timeline scrollytelling — try vanilla first.

**Inline SVGs.** The monogram, floorplan, and blueprint hero are inline so they can be animated and themed. Keep new SVGs inline for the same reason.

**Commit copy in the voice or don't commit it.** Lorem ipsum is forbidden. If you don't have time to write something in Margaret's voice, leave the existing copy.

---

## 6. THE FIVE-MOMENT TEST

Before considering any session "done," walk the site and identify the **five distinct moments** where a reviewer would stop and notice. Examples of what counts:

- A hover state that reveals something unexpected
- A typographic gesture executed with precision (a kerned ampersand, a properly-tracked eyebrow)
- An animation that surprises without showboating
- A photograph that has been *chosen*, not pulled
- A structural choice that breaks the grid intentionally
- A copy moment that lands

What doesn't count: any moment that depends on a stock-Unsplash photo to carry the weight. The design has to do the work.

---

## 7. ANTI-PATTERNS — DO NOT DO THESE

- No emoji anywhere on the site
- No gradient meshes, glassmorphism, neumorphism, neon glows
- No left-aligned text-with-image standard hero (reserved for other Maison Atelier work)
- No editorial stacked-serif treatment in the hero (reserved for Maison Atelier's own site)
- No gold or yellow as a primary accent (reserved for Maison Atelier)
- No diamond-shaped motifs (reserved for Maison Atelier)
- No drop shadows on cards — use thin ink borders or bone-shadow background steps
- No bouncy easing — everything is `cubic-bezier(0.16, 1, 0.3, 1)`
- No exclamation marks in copy. Ever.
- No purple, teal, mint, or "tech-startup" colors
- No fake attributed testimonials. Press excerpts may be unattributed.

---

## 8. WHAT NOT TO TOUCH

These are settled — changing them creates rework without benefit:

- The seven-page architecture
- The color tokens and font stack
- The brand voice
- The seven process phases (Inquiry / Site Study / Schematic / DD / CDs / CA / Stewardship)
- The four engagement models
- The four sensibility archetypes
- The 14 project names — the naming convention (`The [Street/Place] [Typology]`) is doing real branding work

---

## 9. SUCCESS LOOKS LIKE

When you hand this back, a reviewer should be able to:

- Spend ten minutes on the site without seeing anything generic
- Point to five specific "I haven't seen that before" moments across at least five pages
- Click every interactive element (floorplan hotspots, before/after, filter pills, estimator steps, quiz options, engagement cards) and have each one feel deliberate
- Test on an iPhone, an iPad, and a 27" monitor without finding a broken layout
- Read any paragraph of copy and not notice that it was written quickly

That's the bar. Margaret Holloway is reviewing it Friday morning over black coffee in the Tradd Street studio. Build accordingly.
