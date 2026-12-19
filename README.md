# Cardcaptor Richa — revised game build

This is an updated browser build for the existing GitHub repository. It uses the repository's existing `BGM/`, `Backgrounds/`, `Characters/`, and `Songs/` folders.

## Install into the existing repository

1. Download and extract this package.
2. Copy **only** `index.html`, `style.css`, `game.js`, `story.json`, and `songs.json` into the root of the existing `Cardcaptor-Richa` repository, replacing the older versions.
3. Keep your existing asset folders and their filenames unchanged. This package intentionally does not replace your uploaded audio, background, or character files.
4. Commit and push the changes. GitHub Pages should redeploy automatically if it is already enabled.

## Updated behavior

- Apple Music playlist link is configured.
- Corrected song-title / artist fields to match the supplied song list.
- Story data retains speaker names and displays the matching character sprite during dialogue.
- The Hogwarts invitation is rendered as a parchment letter in HTML/CSS.
- Clicking anywhere in the story scene advances dialogue; Enter also works.
- BGM pauses as soon as a quiz begins.
- Quiz clips play from the supplied start point for 20 seconds, then advance automatically. There is no replay button.
- Each helper skill can be used once per question. Each still has three uses per stage; uses do not refresh on retries.
- Quiz cast sprites: Anya and the Minions at every challenge, plus Hagrid / Gong Yoo / Mabel / Doctor Strange in their relevant stages.
- Stage minimums are 0/3, 2/5, 2/5, and 5/12 (9 cards overall to clear all stages).
- Sakura petals continue to fall as a lightweight CSS/JavaScript effect.

## Asset paths expected

- `BGM/RichaHomeBGM.mp3`, `BGM/HogwartsBGM.mp3`, `BGM/SeoulBGM.m4a`, `BGM/LondonBGM.mp3`
- `Backgrounds/RichaHome.webp`, `Backgrounds/HogwartsGreatHall.webp`, `Backgrounds/HogwartsCorridor.webp`, `Backgrounds/Seoul.webp`, `Backgrounds/London.webp`
- `Characters/Anya.webp`, `Characters/Minions.webp`, `Characters/Hagrid.webp`, `Characters/GongYoo.webp`, `Characters/Mabel.webp`, `Characters/DrStrange.webp`, `Characters/Sakura.webp`
- `Songs/Song1.m4a` through `Songs/Song25.m4a`

The Apple Music URL is already set in `game.js`.
