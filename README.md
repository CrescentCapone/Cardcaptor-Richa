# Cardcaptor Richa — game build

This is a static HTML/CSS/JavaScript visual novel and music quiz. It is designed for GitHub Pages.

## Add your existing assets
The game expects the four folders at the repository root, with these exact names and filenames:

- `BGM/`: `HogwartsBGM.mp3`, `LondonBGM.mp3`, `RichaHomeBGM.mp3`, `SeoulBGM.m4a`
- `Backgrounds/`: `HogwartsCorridor.webp`, `HogwartsGreatHall.webp`, `London.webp`, `RichaHome.webp`, `Seoul.webp`
- `Characters/`: `Anya.webp`, `DrStrange.webp`, `GongYoo.webp`, `Hagrid.webp`, `Mabel.webp`, `Minions.webp`, `Sakura.webp`, `SonettoCardBook.webp`
- `Songs/`: `Song1.m4a` through `Song25.m4a`

Your screenshots show those folders already exist in your repository. Keep them at the root; do not put them inside another `assets` folder. Copy `index.html`, `style.css`, `game.js`, `story.json`, and `songs.json` into the root beside those folders.

## Apple Music playlist
Open `game.js` and paste the playlist URL into the `PLAYLIST_URL` constant at the top. Until then, the ending button displays a reminder rather than opening a broken link.

## Run locally
For best compatibility, run a small local web server from the repository folder (for example, `python -m http.server 8000`) and open `http://localhost:8000`. Directly opening `index.html` may block loading the JSON files in some browsers.

## GitHub Pages
In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. Once deployment finishes, open the published Pages URL.

## Controls and game rules
- Click the dialogue box / continue arrow, or press Enter, to advance.
- Every quiz begins with a 3-second countdown.
- Each song is played from the start/end timestamps supplied in the song list.
- Question mode (song title or artist) and answer order are randomized.
- Anya removes one wrong option; Kevin gives a hint; Bob grants one extra attempt. Each skill has 3 uses per challenge. Uses do not refresh on retries.
- Correctly identified songs remain credited across retries and count once toward the final score.
- Pass thresholds: Hogwarts has no minimum; Seoul 2/5; London 2/5; final challenge 5/12.
- Rank: S 23–25, A 19–22, B 14–18, C 0–13.

## Important implementation note
The supplied story does not include a direct Apple Music playlist URL. Add it before sharing the finished game. The game currently uses one static image per character and the existing audio files; no additional artwork or animation files are required. Falling sakura petals, title screen, countdown, score breakdown, and ending screen are generated with code.
