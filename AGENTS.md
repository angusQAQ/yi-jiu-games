# Game project workflow: GitHub only

The teacher explicitly requires all future work on these four games to happen on GitHub. Local game projects, legacy mirrors, exports and game-generated images are to be removed after their remote backups are verified.

- Canonical repository: https://github.com/angusQAQ/yi-jiu-games
- Main branch: `main`
- Fixed GitHub game URL: https://angusqaq.github.io/yi-jiu-games/
- Fixed Surge game URL: https://angusqaq-yi-jiu-games.surge.sh/ (pending initial authentication and deployment).
- Surge bootstrap: read docs/surge-setup.md. The repository currently needs SURGE_TOKEN before initial Surge publication; enable the repository variable SURGE_ENABLED=true once that secret exists.
- Runtime source and assets: `dist/`. This is a buildless application.
- Offline HTML downloads: GitHub Releases in this same repository.

## Required remote workflow

Read the current remote branch and files through the GitHub connector or GitHub API. Make text and asset changes directly in the remote repository, using optimistic SHA checks and a normal fast-forward commit. Do not clone, recreate a local checkout, download a working copy of the game/assets, run local builds or tests, or start a local game server on the teacher's computer. Do not use the old Sites mirror.

Run checks, builds, exports and any needed browser regression tests in GitHub Actions or an explicitly authorized cloud environment. The hosting workflow runs `npm run check`, creates one shared site bundle, and deploys that bundle to GitHub Pages and, after activation, the fixed Surge domain. Both hosts must pass scripts/verify-deployment.mjs against the same committed SHA and bundle bytes. Once SURGE_TOKEN has been set, enable SURGE_ENABLED=true through the GitHub API and dispatch the workflow for main. Wait for BOTH hosting jobs to succeed and verify BOTH fixed live URLs before reporting a synchronized update complete. A skipped Surge job means setup is still pending, not a successful Surge deployment. Never add dist/CNAME for the Surge domain. Preserve concurrent changes; never force-push. Keep this repository and fixed URL; do not create replacement repositories or change visibility.

Any generated media needed for a requested change must be transferred to GitHub using an authorized workflow. If the available generation tool requires retaining or processing game files on the teacher's computer, explain that limitation and obtain a specific exception before using that local path; do not silently recreate local game files.

## Teaching requirements

Preserve large bold Kai Chinese and clear full-width punctuation, Times New Roman toneless Cantonese pinyin only on option word cards, pictures for action vocabulary, natural Hong Kong Cantonese audio, no timers, direct freeze on pause without overlays, immediate teacher question jumps, and complete illustrated/audio sentence reviews. Keep art at its native proportions. The train has seven or eight carriages depending on phrase chunks; never assume a constant count. Its first three levels have word-length clues and a blue single-star beginner badge; its last two use equal blanks and a gold double-star advanced badge.

When changing words, update sentence-review text, pronunciation metadata, pictures and voice clips together. Use new versioned audio IDs after changing spoken text so caches cannot replay an older sentence. Retain asset provenance and third-party notices in `references/` and `dist/assets/`.

The teacher uses「牀」in all game text, including「起牀」. Preserve its U+7240 Kai font supplement and source notice. Its pronunciation remains hei cong.
