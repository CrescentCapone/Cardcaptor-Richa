# Cardcaptor Richa — updated build

## Replace these files in the repository root
- `index.html`
- `style.css`
- `game.js`
- `story.json`
- `songs.json`

Keep your existing asset folders unchanged:
- `BGM/`
- `Backgrounds/`
- `Characters/`
- `Songs/`

The game expects the exact filenames shown in your repository screenshots.

## Included fixes
- Removed production metadata from the story dialogue.
- Corrected the song title / artist fields for tracks 4–25.
- Corrected scene background keys so images load.
- Shows the full cast present in each scene; the active speaker is highlighted.
- Larger sprites and stage-specific cast during quiz.
- Quiz background matches the current location.
- Scene transitions: Apparition-style flash from home to Hogwarts; Sling Ring portal effect between locations.
- Selecting an answer advances immediately (brief feedback pause); no need to wait for the remainder of the clip.
- Clips time out after 20 seconds.
- One use per skill per question, with three uses of each skill per stage.
- Successful completion returns to the next story line.
- Stage minimums: 0/3, 2/5, 2/5, 5/12 (9/25 minimum overall).

## Deploy
Commit the five files above to the root of the `main` branch and wait for GitHub Pages to finish deploying. Hard-refresh the page with Ctrl+Shift+R.
