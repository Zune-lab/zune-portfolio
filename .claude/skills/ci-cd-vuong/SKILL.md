---
name: ci-cd-vuong
description: Set up, review or harden CI/CD pipelines, mainly GitHub Actions for static sites and Node projects (lint, build, deploy to GitHub Pages, releases). Use whenever a task touches .github/workflows, deploy, release or versioning.
---

# CI/CD

Distilled in new wording from the most-starred CI/CD repos on GitHub (list at the end, checked 2026-12-10). The user's own words beat every rule here.

## 1. Before touching a pipeline
- Read what exists first: `.github/workflows/*`, `package.json` scripts, Node version in `engines`. Change the smallest thing that solves the ask.
- CI should only call scripts that also run locally (`npm run lint`, `npm run build`). If CI needs a step, add it as an npm script first.
- One pipeline = check, build, ship. A failing check must stop the deploy (`needs:` between jobs).

## 2. Security floor (check every time)
- Pin third-party actions to a full commit SHA with the version as a comment: `uses: owner/action@<40-char-sha> # v4.2.0`. Tags can be moved; the tj-actions/changed-files compromise (CVE-2025-30066) hit everyone who pinned to a tag. Official `actions/*` on a major tag is acceptable for a personal repo, but SHA is safer.
- Set `permissions:` at the top to the least needed (`contents: read`) and widen only inside the job that needs it (Pages: `pages: write`, `id-token: write`).
- Never put `${{ github.event.* }}` text (titles, commit messages, branch names) straight into `run:`. Pass it through `env:` and quote the variable. This is script injection.
- `actions/checkout` keeps the token on disk by default; add `persist-credentials: false` unless a later step pushes.
- Avoid `pull_request_target` unless you know why; it runs with secrets on code from forks.
- Secrets only through `secrets.*`, never echoed. Scan for leaked keys with gitleaks (pre-commit hook or its action).
- New dependency versions can be malicious in the first days after release (axios, nx, Sha1-Hulud cases). Prefer `npm ci` with a committed lockfile, and let Dependabot update with a short delay.

## 3. Check the workflow itself
- actionlint: syntax, `${{ }}` type errors, wrong `with:` inputs, bad cron and glob, shellcheck on `run:`. Run it before pushing a workflow change.
- zizmor: security audit (injection, excessive permissions, credential persistence, impostor commits). Run it on every workflow change.
- act: runs workflows locally in Docker for fast feedback. Good for logic, not a perfect copy of GitHub runners (Pages deploy and OIDC will not work locally).

## 4. Speed and reliability
- Cache via `actions/setup-node` `cache: npm`; key everything on the lockfile hash.
- `concurrency:` per branch; cancel old runs for PRs, never cancel a deploy halfway.
- Add `timeout-minutes:` to jobs so a hang does not burn the quota.
- Filter triggers with `paths:` / `paths-ignore:` (e.g. skip deploy when only `*.md` changed).
- Same commands locally and in CI (Dagger's "local-first" idea): if it only works in CI, it is fragile.

## 5. Quality gates for a website
- Lighthouse CI (`lhci autorun`) on PRs: assert minimum scores for performance and accessibility, run several times to reduce noise, set budgets for JS and images.
- Keep existing checks (`npm run lint`, `npm run check:skins` for contrast) as required steps before build.

## 6. Releases and changelog
- Conventional Commits: `fix:` = patch, `feat:` = minor, `feat!:` or `BREAKING CHANGE:` = major. Other prefixes (`docs:`, `chore:`, `ci:`) do not bump.
- release-please: keeps a release PR open, and merging it updates `CHANGELOG.md` and `package.json`, tags and creates a GitHub Release. Fits a site with a human-written log.
- semantic-release: releases on every merge with no PR step. Better for libraries published to npm.
- This repo keeps a hand-written design log in `CHANGELOG.md`; if a release tool is added, give it its own section or file instead of overwriting the log.

## 7. Deploy
- Declarative and versioned (Argo CD's principle): what is deployed should be fully described by files in git, and every deploy traceable to a commit.
- GitHub Pages: build job uploads `dist` with `upload-pages-artifact`, deploy job uses `deploy-pages` with the `github-pages` environment. SPA routes need a 404 fallback (this repo: `system/scripts/spa-404.mjs`).
- Rollback = redeploy an older commit (`workflow_dispatch` on that ref), never hand-edit the live site.

## 8. Finish
- Say what changed in the workflow, what was checked (actionlint, zizmor, local run) and what was not (real Pages deploy).
- Note action versions used and when they were checked; actions move fast.

## 9. This repo's pipeline (set up 2026-12-10)
| Workflow | When | What it does |
|---|---|---|
| `ci.yml` | PR, any branch except main | lint, `check:skins`, build, uploads `dist` for 7 days |
| `deploy.yml` | push to main, manual | same checks, then Pages deploy (deploy job alone has `pages: write`); skips doc-only pushes |
| `codeql.yml` | main, PR, weekly | CodeQL for JS |
| `dependency-review.yml` | PR | fails on high-severity dependency changes |
| `secrets.yml` | PR, main | gitleaks over full history (pinned image, no third-party action) |
| `workflow-lint.yml` | changes in `.github/` | actionlint + zizmor |
| `lighthouse.yml` | PR touching site code | 3 runs; a11y and SEO >= 0.9 (error), perf >= 0.85 and best-practices >= 0.9 (warn). Local baseline: 94 / 96 / 96 / 100 |
| `release-please.yml` | push to main | release PR from Conventional Commits; writes `RELEASES.md` + `package.json`, never `CHANGELOG.md` |
| `pr-title.yml` | PR | title must be a Conventional Commit; title goes through `env:` |
| `dependabot.yml` | weekly | npm + actions, 7-day cooldown, grouped |

Rules for changing it:
- All third-party actions are pinned to a commit SHA with the version in a comment. Versions checked 2026-12-10: checkout v7.0.1, setup-node v7.2.0, upload-artifact v7.0.2, upload-pages-artifact v5.0.0, deploy-pages v5.0.1, dependency-review-action v5.0.1, release-please-action v5.0.2, codeql-action v4.39.6. Dependabot keeps them fresh; re-check the SHA is the commit (use the `^{}` line for annotated tags).
- Local commands before pushing: `npm run check`, `actionlint`, `zizmor .github`, `gitleaks detect`.
- One-time repo settings (cannot be set from a workflow): Settings > Pages > Source = GitHub Actions; Settings > Actions > General > allow Actions to create pull requests (release-please); turn on Dependabot alerts and, in branch protection for `main`, require `check`, `analyze`, `gitleaks`, `title`.
- PRs opened by `GITHUB_TOKEN` (release-please) do not start other workflows. If required checks hang on the release PR, switch release-please to a fine-grained PAT stored as a secret.
- Not tested for real: the Pages deploy, CodeQL, dependency review and release-please (they need GitHub itself).

## Sources (read these for depth)
- nektos/act (~73k stars): run Actions locally
- sdras/awesome-actions (~28k): curated action list (last updated 2024, check freshness)
- gitleaks/gitleaks (~32k): secret scanning
- argoproj/argo-cd (~25k): GitOps, declarative deploy
- semantic-release/semantic-release (~24k): automated versioning
- dagger/dagger (~17k): programmable, local-first pipelines
- googleapis/release-please (~8k): release PRs from Conventional Commits
- zizmorcore/zizmor (~7k): Actions security audit
- GoogleChrome/lighthouse-ci (~7k): performance and a11y gates
- rhysd/actionlint (~4.5k): workflow static checker
- step-security/harden-runner (~1.3k): runner monitoring, supply-chain incident write-ups
