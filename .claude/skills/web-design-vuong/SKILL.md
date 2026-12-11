---
name: web-design-vuong
description: Design or redesign web pages, portfolios and hero sections so they have character and avoid generic AI looks. Use for any web UI build or polish.
---

# Web design

Distilled in new wording from the sources listed at the end. The user's own words beat every rule here.

## 1. Before building
- Read the project first: package.json, tokens, fonts, existing brand. Keep what is real.
- Write five lines: who it is for, the one action, 2-3 character words (not "modern/clean"), the world it belongs to, one signature detail.
- If material is missing (photos, projects, facts), ask once. Never invent numbers, quotes or logos.
- Redesign: show the direction and a hero first, wait for approval. Keep features, content and routes.

## Colour (the user's default)
- Default palette for every design: **yellow + black + one pop colour**. Change it only when the user asks.
- Split by area, about 60-30-10: dominant (black in dark, yellow in light), secondary (panels, text), pop (main button, ticker).
- Current tokens. Dark: bg #0e0e0e, yellow #ffd400, pop #4de1ff. Light: bg #ffd400, ink #0e0e0e, links #1d2fbf.
- A pop colour must contrast with what it sits on: cyan works on black, not on yellow.
- Check every text/background pair (4.5:1) before shipping.

## Reference sites (checked 2026-12-10, second pass added uiverse, codrops, godly, fresh awwwards; ideas only, check the licence before copying code)
Each line: what it is, then what to take from it.
- **prompt-motion.com** (gallery of Claude-made motion videos, each with its prompt). Take: direct motion like a film, in beats on one timeline, scenes with no magic numbers. Prompts that work say "fast and smooth, not bouncy", name a style instead of describing it, and ask to check first/middle/last frame for clipped text.
- **itshover.com** (263 icons, React + Motion; MIT per its repo, one mirror says Apache 2.0, check). Take: an icon moves only on hover, focus or press, drawn with strokes (draw / nudge), never a loop. Each icon exposes start/stop so a parent card can drive it.
- **motion-primitives.com** (about 34 pieces, Motion + Tailwind, MIT). Take: text effect per word/char, text scramble, magnetic, spotlight, tilt, morphing dialog, animated number. They are small on purpose: copy the idea, not the layout.
- **ui.watermelon.sh** (1000+ free shadcn registry items, MCP endpoint). Take: browse it for blocks and layout patterns, install through the shadcn CLI so the source lives in your repo.
- **kokonutui.com** (100+ free components, MIT, plus a paid Pro). Take: buttons with real feedback (hold, slide to confirm), cards that are alive but quiet, AI-style inputs.
- **bencho.dev** (44 free blocks, 24 synthesised sounds, MIT; Pro blocks, name and photos not covered). Take: group by gesture (slide, hover, drag, press, type, swipe); sounds come from Web Audio with no audio files; keep sound off by default.
- **awwwards.com** (SOTD / portfolios; jury scores Design 40, Usability 30, Creativity 20, Content 10; Developer Award adds semantics, animation, accessibility, performance, responsive, markup). Take: one big idea per site (a VHS tape slider, a single 2-colour palette #fff/#111), real 404 and page transitions, content that is specific. Never copy a site; copy the level of commitment.
- **uiverse.io** (community library of 3,500+ CSS/HTML elements, copy as code or into Figma, Tailwind supported; its `galaxy` repo archives them under MIT; asks for credit to the creator and Uiverse). A newer paid line, Uiverse Design, ships templates with a DESIGN.md so an agent follows the style. Take: small self-contained CSS elements (switch, loader, button) are the right size to adapt; always credit the author (the flashlight switch, loader and back-to-top here already do).
- **codrops (tympanus.net/codrops, github.com/codrops)** (tutorial + demo pairs; demos are MIT unless a demo says otherwise, some older ones say "free to build on, do not republish as-is"; check each README). Take: intro animations, kinetic-type page transitions, hover grids, scroll text highlights; read the article for the *why*, rebuild it, keep the demo out of the repo.
- **godly.website** (hand-curated gallery by Rejiggle since 2021, bold and experimental work). **siteinspire, land-book, saaspo, onepagelove** are the same kind of galleries (layouts, not code). Take: use them to find a *direction* before building (look for 3 sites, name what they share), never to copy a layout.
- **awwwards, fresh read (Dec 2026)**. Recent SOTDs: Griflan Labs (9 Dec, 7.47), Continuance, premotio, Monet 100, PDA Architecture, Garcy Studio. Portfolio winners: Arc's Portfolio (7.26; its Developer Award breakdown is Animations 8.4, Responsive 7.8, WPO 7.8, Markup 7.4, Semantics 7.2, **Accessibility 7.0**). Take: even winners are weakest on accessibility and semantics, so real semantic HTML, focus states and reduced motion are the cheapest way to stand out. Their per-site "Elements" list (page transition, 404, scroll profile) is a good checklist of what jurors single out.
- **emilkowalski skills on ui-skills.com** (choreograph, gestures, improve-animations). Take: see "Choreography" below.
- **React Bits, Magic UI, Aceternity, Cult UI** (showpiece effects; Aceternity's licence page needs a check). Animate UI (everyday controls). Use one effect from them, not five.

## Motion and intros
- Intro: one object that keeps changing shape (dot, square, bar, name), no cuts, under 1.5 s of motion, click or Enter to skip, then it lifts away (transform) so the hero is already underneath. Hero words start on the last beat of the lift.
- One clock: intro and hero read the same timings from `src/config/intro.js`. No timing numbers inside scenes.
- No bouncy easing, particles, glows or 3D spins. Default curve `cubic-bezier(0.7, 0, 0.2, 1)` for entrances; `0.23, 1, 0.32, 1` for small hover moves.
- One showpiece per page; icons move only on hover, focus or press.
- Porting from a library: take the idea first; add a dependency only if CSS cannot do it.

### Choreography (hero entrance and anything with several moving parts)
- Cast each element: Lead (moves first, travels most), Support (follows, smaller), Decoration (fade only), Static (does not move).
- One entrance per container: if the parent animates in, children do not also stagger.
- Stagger gaps shrink along the group (e.g. 0, .09, .165, .225, .27 s) instead of equal steps. Hero or marketing may use 100-150 ms steps; product UI 30-80 ms and under 300 ms total. Never stagger menus, lists or anything opened often.
- Together by default; sequence only when order carries meaning; overlap the handoff so it reads as one gesture.
- Exits are short, simultaneous and mirror the entry.
- Idle attention loops wait about 2.5 s, repeat rarely, and stop while the user interacts.
- Reduced motion: drop movement and delays, keep opacity, content appears together.

### Page and view changes (learned from the sources above, second pass)
- Current choice (user asked for a bold change): five accent bars wipe over the screen, the page swaps behind them, they leave the same way; reversed when going back. About 0.9 s in total. Reduced motion swaps at once; fast repeat clicks keep only the last target.
- Buttons: one colour layer grows from the pointer entry point and leaves toward the exit (CSS-Tricks / Framer pattern). Never stack it on a component that already uses ::after. No nav button row: one shape morphs (pill, round toggle, large-type menu). The user rejected button navbars.
- Press feedback for every main button/link goes through one place (`src/lib/press.js`, WAAPI on the `scale` property: 0.96 small controls, 0.985 cards, 90 ms in, ease-out back). It does not touch `transform`, so hover and magnetic effects keep working. Do not add `:active` scale rules per component.
- Magnetic only on the one primary action (motion-primitives uses spring bounce 0; Subframe's note: keep everyday navigation still). Navigation links get the sliding pill and press feedback, not magnetism.
- A link that changes page and a link that scrolls look the same family: pill, accent border, arrow that nudges 4 px on hover/focus.

### Gestures and press feedback
- Main button: scale to 0.97 for ~100 ms on press (not a spring), focus ring stays. Text links: a thin accent line draws from the left on hover/focus (transform only) instead of changing colour.
- While the pointer is down the element is the finger: 1:1, no spring, no transition, no React state per move. After release, a spring seeded with the release velocity.
- Dismiss on distance OR velocity. Bounce only at the end of a drag, 0.1-0.3, none for button clicks.
- Hold-to-confirm uses `linear` for the hold and a fast ease-out for cancel.
- Never use keyframes on something a gesture can touch (they cannot be caught mid-flight). Hover effects only under `(hover: hover) and (pointer: fine)`.

### Sound (from bencho)
Off by default, short (under 150 ms), tied to a real action, one volume setting. Generate with Web Audio, no files.

## 2. Avoid defaults
Purple-blue gradients, glows, gradient text, emoji as icons, small tracked ALL-CAPS eyebrow labels, rows of identical cards, one italic accent word in a headline, fake metrics.
Test: if swapping in another name leaves the page just as fitting, it is a template. Push further.

## 3. Craft
- One memorable element per screen (photo, live demo, interaction). Everything around it stays quiet.
- Spacing on a 4px scale; space inside a group is smaller than between groups.
- Colours and fonts as tokens. One accent, at most two type families.
- Hero: headline of about 7 words, one sentence, one primary action, visible without scrolling.
- Motion: at most one entrance; otherwise it answers the user. Animate transform and opacity only.

## 4. Floor (check every time)
- Text contrast 4.5:1, body 16px, touch targets 44px.
- Keyboard focus visible; nothing depends on hover alone.
- Respect prefers-reduced-motion; content readable if scripts fail.
- No horizontal scroll at 360px; reserve space for images.

## 5. Finish
1. Screenshot on desktop and mobile (if you cannot, say so).
2. List the 3 weakest points, fix one layer at a time: spacing, colour, copy, type, layout, details, motion.
3. When editing code, return only the changed parts.

## Sources (read these for depth)
- https://github.com/anthropics/skills (frontend-design, Apache 2.0)
- https://github.com/Nutlope/hallmark (MIT)
- https://github.com/heydamir/unslop by Damir Sokolovsky (CC BY 4.0)
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (MIT): searchable palettes, fonts, UX rules
- https://github.com/ibelick/ui-skills (MIT)
- https://github.com/emilkowalski/skills (choreograph, gestures, improve-animations; browse via ui-skills.com)
- https://www.awwwards.com/websites/portfolio/ (portfolio winners; read the Elements and Score sections of a site page)

## Navbar
- No border on every link: one soft pill that slides to the hovered/focused link; only the back button is solid.
- Small icons move one part, only on hover/focus, and stop under reduced motion.
- Page change: old content leaves fast (140ms), new content rises with slight scale and blur (340ms).

## Interactive backgrounds (searched 2026-12-10)
- React Bits (reactbits.dev, Backgrounds): Dot Grid (springy, click shockwave), Dot Field (bulge, glow), Ripple Grid, Waves.
- Aceternity "dot distortion" and 21st.dev dot grids use the same recipe: canvas, push from pointer, spring home.
- Here: `DotField.jsx`, zune skin only, stops drawing when still, no movement under reduced motion.

## v3 direction (2026-12-10, user gave full authority)
- One idea: the dot grid. It stays as the background. The user found a dot-matrix intro ugly: the intro is large display type that rises, then lifts. Nav must share the page colours (no cream blob). Replaces the curtain preloader.
- Type is the layout: oversized hero, projects as a large index with art revealed on hover.
- Inspiration checked by search only: supahero.io (curated hero gallery), awwwards big-typography elements. Gallery pages were not opened.

## Intro, menu, page change v4 (replaces the shutter bars)
- TextRoll copied from motion-primitives (MIT, license kept in `src/components/ui/`). Check a repo license before copying; a credit alone is not enough.
- Intro: name rolls in 3D, sheet lifts with a curved edge. Page change: curved accent sheet carrying the target name. Menu: wide numbered list, letters roll on hover.

## Techniques learned in this redesign
- Pointer-origin fill: set `--fx`/`--fy` on pointerover/out, animate `clip-path: circle()` on one layer.
- Interactive dot grid: canvas, repel + spring (`v = (v + force - offset*0.06) * 0.86`), stop the frame loop when still.
- Morph menu: animate width and height of one box; set `inert` on the closed panel; close on Escape and outside click.
- Curved sheet: oversized pseudo-element with elliptical border-radius above and below a full-screen layer.
- Verify hover and menu states with Playwright screenshots, not only lint and build.
- Commit new files with `git add -A`; `git commit -a` skips them (it once shipped a patch without its CSS).
