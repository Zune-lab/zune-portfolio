# zune.dev

Personal portfolio of **Zune**, a website "about me" with a terminal / code-editor look, built with React + Tailwind and hosted on GitHub Pages.

🔗 **Live site:** https://zune-lab.github.io/zune-portfolio/

> `chillax guys. code for fun, ship small weird things.`

---

## About this site

This is where everything about me lives in one place: who I am, what I've been through, what I'm working on, and how to reach me. The whole page "plays" a terminal: section titles are file names (`about.js`, `log.sh`, `projects/`), the journey log is written like `git log`, and there's even a real terminal you can type commands into at the top of the page.

## Why I made it

- **Everything in one place.** My projects are scattered across GitHub and my socials are all different. A single page helps people quickly understand what I do without having to go looking.
- **A place to experiment.** It's also a playground for UI and animation: the flashlight switch, the preloader, card effects, a background that changes with the time of day... things that are hard to fit into a serious project but are a lot of fun to build.
- **A place to look back.** The `log.sh` section records my coding journey, so someday I can look back and see how far I've come.
- **Learning by doing.** I moved the site from plain HTML/CSS/JS to React (Vite) + Tailwind to make it easier to grow and maintain, and to practice organizing a real frontend project.

## Tech and why

| Tech | Why |
|---|---|
| **React 19 + Vite** | Splits the page into small components so changing one thing doesn't break another; Vite makes dev and build very fast. |
| **Tailwind CSS + CSS variables** | Fast to style; theme colors, time-of-day colors and skins live in CSS variables (`src/index.css`, `src/styles/skins/`), so changing a theme doesn't touch any component. |
| **Plain CSS for complex animation** | The 3D flashlight, preloader, wipe effects and so on are hard to express cleanly with utility classes, so they get their own CSS next to each component. |
| **No backend** | Time-based status, `mailto:` feedback and everything else runs in the browser: simple, free, and no visitor data is stored. |
| **GitHub Pages + GitHub Actions** | Free hosting; every push to `main` builds and deploys automatically. |

---

## Skins (whole-site themes)

On top of dark / light, the whole site can switch **skin**: palette, font, corner roundness and background effects all change at once. Press **Ctrl/Cmd + K** (or the little colour chip in the navbar) to open the picker: arrow keys or hover **live-preview** the page, Enter applies it with a circular reveal from where you clicked, Esc cancels. In the terminal: `theme list`, `theme set <name>`, `theme random`, `theme auto`.

- **Editor themes:** dracula, monokai, nord, gruvbox, solarized, catppuccin, tokyo night (several have both a dark and a light variant).
- **Whole-site skins:** crt green, crt amber, game boy, cyberpunk, blueprint, paper, retro os.
- **Secret skins:** matrix and vaporwave, unlocked by playing the games in `/lab` (or the Konami code).
- **auto:** picks a skin by the time of day in the owner's timezone.

A skin that only has one mode (say dracula, dark only) locks the torch switch and remembers your light/dark choice for when you leave it.

How it works: `<html data-skin="..." data-theme="...">`. A skin is one file in `src/styles/skins/<id>.css` (palette, effects, link hover) plus an entry in `src/config/skins.js`; the rest (`src/lib/skin.js`, the picker in `src/components/layout/Skin/`) is generic. `npm run check:skins` verifies text/background contrast for every skin and mode.

## About me

I'm an introvert by default and I get to know people slowly. I like the kind of frontend work where a small detail (an animation, a hover state, a color that changes with the time of day) makes something feel alive. Most of what I build starts as "this would be fun" and ends up shipped.

## Things I've made

| Project | What it is |
|---|---|
| [a-dumb-gift](https://github.com/Zune-lab/a-dumb-gift) | A small gift, hand-coded, runs straight in the browser |
| [symphony](https://github.com/Zune-lab/symphony) | Experiments with sound and interaction on the web |
| [illusion](https://github.com/Zune-lab/illusion) | Playing with visual illusions in pure CSS |
| [le-tot-nghiep](https://github.com/Zune-lab/le-tot-nghiep) | A keepsake page for graduation day |
| [calender](https://github.com/Zune-lab/calender) | A compact little calendar app, built by hand |
| [a-gift-for-u](https://github.com/Zune-lab/a-gift-for-u) | Another gift page, focused on CSS details |

## Find me

- GitHub: [Zune-lab](https://github.com/Zune-lab)
- Discord: [Zune](https://discord.com/users/1537980605940105331)

## Credits

Many of the small effects on the site are inspired by and adapted from [uiverse.io](https://uiverse.io): the flashlight switch, contact button, back-to-top button, scroll arrow and loader.

## License & authorship

© 2026 **Zune** ([@Zune-lab](https://github.com/Zune-lab)).

- **Code** is released under the [MIT License](./LICENSE). You can reuse it, but you **must keep the copyright notice and license text** in any copy.
- **Personal content** (name, signature, texts about me, journey log, links, photos) is **not** licensed for reuse, see [NOTICE.md](./NOTICE.md).
- If you use this as a template, please replace everything personal with your own, and don't present this work as yours.
- Original repository: https://github.com/Zune-lab/zune-portfolio, the commit history there is the record of authorship.

## Design references

The intro and hero were rebuilt after studying these sites. The notes below are the ideas I took, in my own words; the full rules live in `.claude/skills/web-design-vuong/SKILL.md`.

| Source | What I took |
|---|---|
| [prompt-motion.com](https://www.prompt-motion.com) | Direct motion like a film: beats on one timeline (`src/config/intro.js`), fast and smooth, never bouncy |
| [itshover.com](https://www.itshover.com) | Icons that only move on hover, focus or press (the arrow in the main button redraws itself) |
| [motion-primitives.com](https://motion-primitives.com) | Text scramble, magnetic button, cursor spotlight |
| [ui.watermelon.sh](https://ui.watermelon.sh) | Where to browse blocks; the shadcn registry install flow |
| [kokonutui.com](https://kokonutui.com) | Buttons that give real feedback, quiet cards |
| [bencho.dev](https://bencho.dev) | Group interactions by gesture; sound is synthesised and off by default |
| [awwwards.com](https://www.awwwards.com/websites/portfolio/) | One big idea per page, very few colours, a real jury rubric to self-check against. Even winning portfolios score lowest on accessibility (7.0 for Arc's Portfolio), so semantic HTML and focus states are the cheap way to stand out |
| [uiverse.io](https://uiverse.io) | Small self-contained CSS elements are the right size to adapt, and the creator gets credited |
| [codrops](https://tympanus.net/codrops/) | Intro and page-transition ideas explained with the reasoning, rebuilt rather than copied |
| [godly.website](https://godly.website) | A curated gallery to pick a direction from before building anything |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | Choreography: one lead element, shrinking stagger, one entrance per container |

No code was copied from these sites; each effect is written for this project. Check each library's licence before copying code from it.

## Intro and hero

- **Intro:** a single block changes shape (dot, square, bar, name), then lifts away like a curtain. Click or press Enter to skip. With reduced motion it just fades.
- **Hero:** the words rise one by one (gaps shrink along the line), the last word gets a block that sweeps in, the intro line and the buttons follow. The "who" line decodes once on load. The main button gives press feedback and the "Say hi" underline draws in from the left on hover. Everything reads its timing from `src/config/intro.js`, so one number moves the whole sequence.

## Page transitions and buttons

- **Changing page** swaps as soon as the next page's code is ready, with a short view transition (old content fades out, new content rises; direction follows forward/back). The loader only appears if loading really takes longer than ~200 ms. Reduced motion or a browser without View Transitions: instant swap. Code: `src/lib/pageTransition.js`, `src/styles/interaction.css`, `goTo` in `src/App.jsx`.
- **Press feedback** on every main button and link comes from one small module, `src/lib/press.js` (scale 0.96, cards 0.985, 90 ms in, eased back out).
- **Page-switch buttons** share one look: the hero button, the "See all projects" pill and the navbar pill all use accent border, an arrow that nudges on hover/focus, and the same easing.

## Navigation and motion

- Page change: a curved sheet with the target name (`src/lib/pageTransition.js`), reversed on the way back.
- Navbar: no button row. One shape morphs: name pill at the top, round toggle after scrolling, large-type panel when opened (`Navbar.jsx`, `MorphNav.css`).
- Main buttons: colour spreads from where the pointer enters.
- All of it respects reduced motion. Research notes: `.claude/skills/web-design-vuong/SKILL.md`.

## Background

The dot grid is a canvas (`src/components/layout/DotField/`): dots move away from the pointer, a click sends a wave, then they spring back.

## Intro and home

On the home page the name rises in large type, then lifts away (click or key skips). The hero is oversized type and projects are a large index.

## Credits

`src/components/ui/TextRoll.jsx` is ported from [motion-primitives](https://github.com/ibelick/motion-primitives) (MIT).

## CI/CD

Everything runs on GitHub Actions (`.github/workflows/`). Locally, `npm run check` does what CI does (lint, skin contrast, build).

| Workflow | What it does |
|---|---|
| CI | lint + skin contrast + build + route smoke test on every PR and branch |
| Deploy to GitHub Pages | same checks, then publishes `main`; run it by hand with a commit SHA or tag to roll back |
| CodeQL | weekly and per-PR code scanning |
| Dependency review | blocks PRs that add vulnerable packages |
| Secret scan | gitleaks over the whole history |
| Workflow lint | actionlint + zizmor on any change to `.github/` |
| Lighthouse | accessibility and SEO must stay >= 90 on PRs |
| Release | release-please keeps a release PR open and updates `CHANGELOG.md` from Conventional Commits |
| Android | debug build when `mobile/android` changes |
| PR title | titles look like `feat: ...` / `fix: ...` |

Dependabot opens grouped weekly updates for npm and for the actions themselves. All third-party actions are pinned to a commit SHA. Use Conventional Commit messages (`feat:`, `fix:`, `docs:`, `ci:`) so releases are generated correctly. Run `npm run hooks` once per clone to check commit messages locally.

One-time setup in the repo settings: Pages source = GitHub Actions, allow Actions to create pull requests, and import `system/github/main-ruleset.json` (Settings > Rules > Rulesets) to protect `main`.

## Changelog

Per-version changes are in [CHANGELOG.md](./CHANGELOG.md) (generated by release-please). My hand-written design log is in [docs/DEVLOG.md](./docs/DEVLOG.md).
