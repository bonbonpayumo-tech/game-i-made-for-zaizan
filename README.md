# Christmas Letter Adventure

A cute, romantic Christmas platformer. Collect all 12 gifts across 3 chapters, dodge pits, snowmen and frost sprites,
reach the cozy house at the end, and get a special letter.

## Run
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` -> **Open with Live Server**.

## Controls
A / D or arrows = move, SPACE = jump (press twice for double jump), P / ESC = pause.

## Make it personal
- Short letter inside the game: edit `LETTER` at the top of `game.js`.
- Full letter page: edit the paragraphs inside `letter.html`.
- To open another website instead, change `link` in `LETTER` to the URL.

## Files
- `assets/girl_santa.png` - the girl's sprite sheet (28 frames, 64x64 each). Keep the `assets` folder next to `index.html`.
  If the file is missing, the game draws a fallback character.
- `assets/boy.png` - the boy's sprite sheet (23 frames, 64x64 each). He waits at the end holding the letter.
- `assets/house.png` - the cozy house at the end of the stage (128x128).
  If boy.png or house.png is missing, the game draws its built-in version instead.

## Share it
Upload the whole folder to GitHub Pages or Netlify Drop and send her the link (works on phones too).