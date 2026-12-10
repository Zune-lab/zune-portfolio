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

## Reference sites (checked 2026-12-10; use for ideas, check the licence before copying)
- prompt-motion.com: motion videos made with Claude, each with its prompt. Good for intros.
- itshover.com: React icons that animate on hover (needs `motion`).
- motion-primitives.com: small Motion + Tailwind pieces (text effects, dock, magnetic, morphing dialog).
- ui.watermelon.sh: MIT shadcn registry (components, blocks, templates).
- kokonutui.com: shadcn + Motion; buttons with real feedback (hold or slide to confirm).
- bencho.dev: drag, press and swipe micro-interactions with sound (keep sound off by default).
- Others: React Bits, Magic UI, Aceternity (showpieces); Animate UI (everyday controls).

## Motion and intros
- Intro: one object that keeps changing shape, no cuts, under 2 s, click to skip.
- No bouncy easing, particles, glows or 3D spins.
- One showpiece effect per page; icons move only on hover or press.
- Porting from a library: take the idea first; add a dependency only if CSS cannot do it.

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
