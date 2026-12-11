# Changelog

All notable changes to this project are documented in this file.
The project follows [Semantic Versioning](https://semver.org/) and [Conventional Commits](https://www.conventionalcommits.org/).
Releases after 1.1.0 are generated automatically by [release-please](https://github.com/googleapis/release-please).
Design notes live in [docs/DEVLOG.md](./docs/DEVLOG.md).

## Unreleased

Hand-written summary of the redesign on `new-hero`. release-please still generates the versioned entries.

### Navigation and motion
* The button navbar is replaced by one morphing menu: name and toggle at the top, round toggle after scrolling, numbered large-type list when open
* Page changes use a curved sheet carrying the target name, reversed when going back
* Menu labels roll in 3D on hover and focus (TextRoll from motion-primitives, MIT)
* Main buttons fill from the point where the pointer enters

### Intro and home
* New intro: the name rolls in large type, then the sheet lifts with a curved edge (replaces the preloader)
* Interactive dot-grid background: dots move away from the pointer, clicks send a wave
* Larger hero type, and projects shown as a large index with art revealed on hover

### Fixes
* Stacked double colour on button hover, and an overwritten `.hero-link` effect
* Project art left as a thin strip while closing

## [1.1.1](https://github.com/Zune-lab/zune-portfolio/compare/v1.1.0...v1.1.1) (2026-12-10)


### Bug Fixes

* **android:** resolve Kotlin compile errors ([70824e5](https://github.com/Zune-lab/zune-portfolio/commit/70824e5f57f6c67448c8e741da54f53254179599))

## [1.1.0](https://github.com/Zune-lab/zune-portfolio/compare/41974bd...v1.1.0) (2026-12-10)

### Features

* **intro:** new shape-morphing intro that can be skipped with a click or Enter
* **home:** rebuilt hero and home page layout (projects grid, about and lab sections)
* **theme:** new yellow and black default skin with the Bricolage Grotesque display font
* **ui:** page transitions, press feedback, and a sliding highlight in the desktop navbar
* **ui:** refreshed projects, about, lab, terminal, contact and mobile menu styling

### Continuous Integration

* add CI, CodeQL, dependency review, secret scanning, workflow linting and Lighthouse checks
* harden the Pages deploy (pinned actions, least-privilege permissions, timeouts)
* add route smoke tests, an Android debug build and rollback by commit or tag
* add release-please, pull request title check, Dependabot, and issue and PR templates

## 1.0.0 (2026-12-10)

### Features

* personal portfolio with home, about, projects and lab pages in a terminal / code-editor style
* interactive terminal, time-of-day status, and switchable site-wide skins with secret unlocks
* lab with mini games, interactive creatures and a banner maker, each on its own route
* cameo pets, screen-saver "nap" mode and custom scrollbars
* native iOS and Android app sources under `mobile/`
* MIT license for the code, with a notice covering personal content

### Bug Fixes

* crash, accessibility, input handling and mobile layout fixes
* performance improvements for animations, rendering and tab switching
