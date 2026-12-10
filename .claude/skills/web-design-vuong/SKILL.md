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
