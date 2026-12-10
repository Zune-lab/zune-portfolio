# Changelog

All notable changes to this project are documented in this file.
The project follows [Semantic Versioning](https://semver.org/) and [Conventional Commits](https://www.conventionalcommits.org/).
Releases after 1.1.0 are generated automatically by [release-please](https://github.com/googleapis/release-please).
Design notes live in [docs/DEVLOG.md](./docs/DEVLOG.md).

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
