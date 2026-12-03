# WILBERT'S DAM REPORTS — THE ANIMATED STUDIO

Autonomous animated video production system for the **Y'ALL TOO Affiliate Network**.

Wilbert the Dam Guide is the animated host, narrator, and star of a series of promotional videos targeting content creators.

## Quick Start

```bash
npm install
npm run render
```

The rendered video will be at `episodes/001-creator-intervention/episode-001.mp4`.

## Project Structure

```
/public/characters     — Character assets (Wilbert)
/public/audio          — Sound effects and music
/src/scenes            — Scene components (React/Remotion)
/src/components        — Reusable animation components
/src/animation         — Easing and motion utilities
/src/episodes          — Episode compositions
/episodes/001-*/       — Episode 001 deliverables
/docs                  — Documentation
```

## Episode 001: THE CREATOR INTERVENTION

A 40-second vertical (9:16, 1080x1920) animated promotional video.

**Scenes:**
1. The Creator Emergency — Wilbert interrupts with breaking news
2. The Unpaid Content Problem — Views without revenue
3. The Solution — Dam gates open, affiliate links revealed
4. The 50% Reveal — Commission announcement with celebration
5. The Creator Roast — DAM Court comedy scene
6. The DAM Finale — CTA and branded end card

## Production Stack

- **Remotion** — React-based programmatic video composition
- **FFmpeg** — Audio synthesis, video encoding
- **TypeScript** — Type-safe scene and component development
- **Chromium** — Frame rendering via headless browser

## Commands

| Command | Description |
|---------|-------------|
| `npm run render` | Render Episode 001 to MP4 |
| `npm run render:thumbnail` | Generate thumbnail image |
| `npm run studio` | Open Remotion Studio for preview |

## Adding Voiceover

1. Record dialogue per the script in `episodes/001-creator-intervention/voiceover-script.md`
2. Place audio files in `public/audio/voiceover/`
3. Add `<Audio>` elements in the scene components
4. Re-render

## Creating New Episodes

1. Create a new scene directory under `/episodes/`
2. Write scene components in `/src/scenes/`
3. Create an episode composition in `/src/episodes/`
4. Register it in `/src/Root.tsx`
5. Add a render script to `package.json`

## Requirements

- Node.js 18+
- npm 9+
- FFmpeg (for audio generation)

## License

Proprietary — Y'ALL TOO / Wilbert's Dam Reports
