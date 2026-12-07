# Sujit Moharkar — Portfolio V3

Recruiter-focused responsive portfolio for a B.E. AI & Data Science student. Built with plain HTML, CSS and JavaScript; no runtime dependencies, external font requests, tracking or build step.

## Live website
https://sujit3233.github.io/Sujit-Portfolio/

## Local preview
Run `python3 -m http.server 8000` in the repository root and open http://localhost:8000.

## Features
- Responsive glass-inspired layout and original portrait.
- Dark/light modes with local preference persistence.
- Direct project, resume, GitHub and LinkedIn links.
- Accessible navigation, reduced-motion support and visible focus indicators.
- Project statuses clearly separate prototypes and guided learning starters from completed professional work.
- Visuals are conceptual diagrams, not fabricated screenshots or performance results.

The existing resume PDF is retained without modification; review it for consistency before applications. Training and education details are self-reported; no credential PDF or verification link is published.

## Restore V1
The complete previous version (including assets) is stored in branch `backup/portfolio-v1-2026-12-07`, commit `e3aea1e16156b9b4382de88eab8c0962623db179`.

To restore that exact tree while retaining main history, create a new commit on main using the backup tree. Alternatively, from a clean local clone:
```sh
git switch main
git pull --ff-only
git restore --source=backup/portfolio-v1-2026-12-07 --staged --worktree .
git commit -m "Restore portfolio V1"
git push origin main
```
Fetch the backup branch first if needed. Do not force-push.

## V3

Refined navigation, animations, project filters and case studies, live GitHub data with fallback, terminal and resume preview. V2 backup: `backup/before-portfolio-v3-2026-12-07`. Actual screenshots and credential links remain pending. Original assets preserved.
