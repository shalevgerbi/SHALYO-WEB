# SHALYO — Artist Profile (static)

This is a minimal static site scaffold for the SHALYO psytrance artist profile. It contains sections for Tracks, Bio, Upcoming Gigs, Instagram videos, and social links.

Getting started (Next.js)

1. Install dependencies and run the dev server:

```bash
cd d:\Shalyo\SHALYO-WEB
npm install
npm run dev
```

2. Open http://localhost:3000

Where to replace content
- Tracks: update `src/components/Tracks.js` with your SoundCloud/Spotify embed URLs or point audio sources to `public/assets/`.
- Bio: edit the content in `src/components/Bio.js`.
- Gigs: update `src/components/Gigs.js`.
- Instagram: replace `POST_ID` in `src/components/Videos.js` or paste full embed HTML.

Notes
- Instagram embed: the app loads the Instagram embed script client-side. Instagram embeds must be public to display correctly.
- The project is a minimal Next.js scaffold — extend components or convert to MDX/pages as needed.
