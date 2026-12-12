# ETERNALLY ASVIKA

*Some stories are not written. They are felt.*

A private, interactive love story for one person: seven connected chapters, built mobile-first for an Android phone, hosted for free, no backend, nothing collected.

| # | Chapter | What happens |
|---|---------|--------------|
| 1 | The Beginning | A dark sky, one ringed planet, her name appears letter by letter. One button. |
| 2 | A Universe of You | A constellation draws itself. Each star opens a message you wrote. |
| 3 | The Garden of Feelings | A few roses bloom, petals drift. Each rose opens a message. |
| 4 | Our Soundtrack | A vinyl record and a real player (play, pause, progress, volume). Starts only when she taps play. |
| 5 | Words from the Heart | A sealed envelope opens and your letter appears, typeset. |
| 6 | Little Moments, Forever | Your photographs with dates and captions. Tap one for the full-screen memory (swipe, arrows, Esc). |
| 7 | Eternally | The sky, constellation, planet and a rose return. Final message, optional surprise, replay. |

---

## The most important thing: this is **your** story

The supplied photographs, voice note, and relationship details have been added to this version. Photo dates and the relationship start date are left empty because none were provided.

All personal content lives in one file:

`src/content/personalContent.ts`

Edit text there and the page updates. Any line beginning with `[Placeholder]` is shown with a small **PLACEHOLDER** tag until you replace it.

### Before sharing

- [ ] Confirm the voice note and personal wording are exactly what you want to share.
- [ ] Add photo dates or a relationship start date only if you want them shown.
- [ ] Test the site on your phone before sending the link.

Tips that make it feel personal rather than generic: name specific things only you would know; keep each star or rose message to one or two sentences; let the letter be short and plain rather than long and ornate.

---

## Install and run

You need **Node.js 20.19 or newer** ([nodejs.org](https://nodejs.org), free).

```bash
# 1. open a terminal in this folder, then:
npm install

# 2. start the live preview (auto-refreshes when you save)
npm run dev
```

The terminal prints two addresses. Open the `Local` one on your computer. To see it on your Android phone, connect the phone to the **same Wi-Fi** and open the `Network` address.

Other commands:

```bash
npm run typecheck   # TypeScript check only
npm run build       # type-check + production build into dist/
npm run preview     # serve the production build locally
```

---

## Add your audio

1. Keep the audio as **MP3**. The supplied WhatsApp voice note is already MP3 audio.
2. It is included at `public/audio/asvika-voice-note.mp3`.
3. In `personalContent.ts`, edit `track`: `title`, `artist`, `note`.

If you use a different file name, change `track.src` (path is relative to `public/`, e.g. `"audio/another.mp3"`).

The first screen asks her to put on earphones. The audio starts when she taps **I'm ready**; this user gesture lets the browser allow playback. If playback is blocked, she can tap play in the soundtrack chapter. A small pause button stays at the top right on every later chapter.

If the file is missing, the player says so plainly and the play button is disabled. It never pretends.

**Compress with ffmpeg (optional):**
```bash
ffmpeg -i original.wav -c:a libmp3lame -b:a 128k public/audio/asvika-voice-note.mp3
```

### Album artwork (optional)

Put a square image at `public/photos/cover.webp` (or change `track.artwork`). It appears on the record label. Without it, the label shows her initial.

---

## Add your photographs

1. The seven supplied photos are in `public/photos/` as `memory-01.png` through `memory-07.png`.
2. In `personalContent.ts`, edit the `memories` list. For each photo set `src`, `alt` (a short description for screen readers), `caption`, `date`, and `shape`:
   - `"portrait"` (4:5), `"landscape"` (3:2) or `"square"`.
   - Pick the shape closest to the photo so nothing is cropped badly. The gallery reserves that space, so the page does not jump while images load.
3. Add or remove entries freely. The supplied photos have no dates in the content; add dates only if you know them.

A photo that is not found shows a labelled frame saying which file to add, never a broken-image icon.

### Optimise photos (important for phones)

A raw phone photo is 3 to 8 MB; she should receive about 150 to 300 KB each.

**Easiest, no install:** [squoosh.app](https://squoosh.app). Choose WebP, quality about 80, resize longest side to **1600 px**.

**Batch with ImageMagick:**
```bash
mkdir -p public/photos
for f in originals/*.jpg; do
  magick "$f" -resize 1600x1600\> -quality 80 "public/photos/$(basename "${f%.*}").webp"
done
```

**Batch with Node (sharp):**
```bash
npm i -D sharp
node -e "const s=require('sharp'),fs=require('fs');fs.readdirSync('originals').forEach(f=>s('originals/'+f).resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('public/photos/'+f.replace(/\.\w+$/,'.webp')))"
```

Photos are lazy-loaded, so only the ones near the screen are fetched.

---

## Edit the stars, roses, letter and ending

All in `personalContent.ts`:

| What | Where | Notes |
|------|-------|-------|
| Opening line, button text | `opening` | |
| Star messages | `stars` | `x` and `y` are percent positions in the sky. Stars are joined in list order. Keep 4 to 8. |
| Rose messages | `roses` | `size` 1.35 makes the "hero" rose; keep roses few. |
| The letter | `letter` | One string per paragraph. Add or delete lines freely. |
| Final message | `finale.message` | |
| Day counter | `finale.since.date` | e.g. `"2024-02-14"`. Leave `""` to hide it. |
| Surprise | `finale.surprise` | Set `enabled: false` to remove the button. |

Colours are in `src/styles/global.css` under `:root`. Fonts are Cormorant Garamond (headlines), Inter (interface) and Caveat (a few handwritten signatures), loaded from Google Fonts in `index.html`.

> **Privacy note on fonts.** Google Fonts is a free service, but a visitor's browser contacts Google to get the fonts. If you want zero third-party requests, download the three font families, put the files in `public/fonts/`, and replace the `<link>` in `index.html` with `@font-face` rules. The site works without the fonts too: it falls back to system serif and sans fonts.

---

## Put it online, free

The build output is a plain static folder (`dist/`). Any of these is free for a personal site, subject to each provider's current limits. Check their pages.

### Option A: Cloudflare Pages (recommended)

1. Push this folder to a GitHub repository (private is fine).
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → connect the repo.
3. Build command: `npm run build` · Output directory: `dist`
4. Save. You get a `*.pages.dev` address. Your own domain (for example `astrelum.com`) can be attached under **Custom domains**.

### Option B: Netlify

1. **Add new site** → **Import from Git** (or drag the `dist/` folder onto netlify.com/drop after `npm run build`).
2. Build command: `npm run build` · Publish directory: `dist`

### Option C: GitHub Pages

A repository-root workflow at `.github/workflows/deploy.yml` builds the app from `eternally-asvika/` and publishes its `dist/` output.

1. In the repository, open **Settings** → **Pages** → set the source to **GitHub Actions**.
2. Push to `main` or run the **Deploy to GitHub Pages** workflow manually from the **Actions** tab.
3. Every successful run publishes the site. The repository and site are public, so the photos, audio, and personal text are visible to anyone with the URL.

All asset paths are relative (`base: "./"`), so the site works at the root of a domain or inside a sub-folder.

**Keep it private-ish:** the page has `noindex`, so search engines are asked to skip it. Anyone with the link can still open it, so send the link only to her.

---

## How it is built

```
src/
  content/personalContent.ts   ← the one file you edit
  content/types.ts             ← the shape of that content
  scenes/                      ← the seven chapters
  components/
    StarField/                 persistent canvas sky (~30 fps, pauses when hidden)
    Constellation/             pixel-exact SVG lines + tap targets
    RoseGarden/                hand-built SVG rose, falling petals
    MusicPlayer/               vinyl + real controls
    Letter/                    envelope + typeset letter
    MemoryGallery/             gallery, photo states, full-screen lightbox
    ProgressIndicator/         seven hairline chapter marks
    SceneTransition/           fade between chapters, focus handling
  hooks/
    useSoundtrack.tsx          one shared <audio>, never autoplays
    useReducedMotion.ts
    useElementSize.ts
  styles/global.css            tokens, layout, shared motion
public/ audio/ photos/         your media
```

Decisions worth knowing:

- **Dependencies:** React and Vite only. No animation library, no Three.js, no icon package. Every motion is CSS transform/opacity or one small canvas, so it stays smooth on ordinary Android hardware. (The brief offered GSAP and Three.js as optional. Neither earns its weight here.)
- **One sky.** The star canvas never unmounts, so chapters feel like one continuous night rather than seven pages. Chapter changes are a 650 ms fade.
- **Restraint on purpose.** One planet. Four roses. Six stars. No hearts, no neon, no card grids. Contrast between the near-black sky and a few warm points of light is what reads as romantic.
- **Nothing important hides behind animation.** Text is real DOM text, reveals are capped (the letter is fully visible within about 5 s), and every chapter has a visible Continue.
- **No data leaves the device.** No analytics, no forms, no storage, no network calls except loading the site's own files and the optional fonts.

### Accessibility

Keyboard-operable everywhere (Tab, Enter, Esc, arrow keys in the gallery), labelled controls, 44 px minimum touch targets, focus moves to each new chapter, visible focus rings, `aria-live` for revealed messages, and `prefers-reduced-motion` is honoured: stars stop twinkling, petals and record spin are removed, constellation lines and roses appear already drawn, chapter changes are instant.

---

## Testing checklist

Run through this on a real phone before you send it. ✔ = verified by an automated browser test while building (see the note below).

- [ ] ✔ Opens at 360, 375, 390, 412 and 430 px wide with no sideways scrolling
- [ ] ✔ Every chapter's text and buttons stay inside the screen at 360 × 640
- [ ] ✔ Enter Our Universe → every chapter reachable with Continue
- [ ] ✔ All stars open a message; lines end exactly on the stars
- [ ] ✔ All roses open a message
- [ ] ✔ Music does **not** play until play is tapped
- [ ] ✔ Play, pause, seek, mute and volume all work; music continues into later chapters
- [ ] ✔ Missing song → clear message, play button disabled
- [ ] ✔ Envelope opens; all letter paragraphs end up fully visible
- [ ] ✔ Photos load; a missing photo shows a labelled frame; lightbox opens, swipes, arrows and Esc work
- [ ] ✔ Surprise opens and closes; "Begin again" returns to chapter 1
- [ ] ✔ Keyboard-only: Tab reaches the buttons and stars, Enter activates them
- [ ] ✔ Reduced-motion mode: content visible immediately, no spinning or falling
- [ ] No `[Placeholder]` or PLACEHOLDER tag is left anywhere
- [ ] Real song plays on your own phone, with sound on and silent mode off
- [ ] Opened once in Chrome **and** Samsung Internet (if she uses it) on Android
- [ ] Opened once on the final public link, not just on your computer
- [ ] Spelling and names read aloud once

> **About the ✔ marks.** They come from a scripted Chrome test run (Playwright, 77 checks) against a build of this code with test photos and a test tone, at phone-sized viewports with touch emulation. That is not the same as a physical Android phone, and it did not include Samsung Internet or Firefox. The real-device lines above remain yours to tick.

---

## Troubleshooting

- **Blank page after deploy at a sub-path** → make sure you deployed `dist/` from `npm run build` (paths are relative).
- **No sound on phone** → check silent mode / media volume, and that you tapped play once. iOS and Android both require a tap.
- **Photo shows "not added yet"** → the file name in `personalContent.ts` doesn't match the file in `public/photos/` (names are case-sensitive on hosting).
- **Fonts look plain** → the font request was blocked or offline; the fallback fonts are used. Everything still works.
