# SHALYO - Artist Website

Official website for SHALYO, the psytrance project of Shalev Gerbi - https://shalyo.com

Next.js (pages router) single-page artist site: featured release with countdown,
live dates, tracks, bio, Instagram videos, and social / booking links.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Where to edit content

- Release and countdown: `src/components/FeaturedRelease.js`
- Live dates: `src/components/Live.js`
- Tracks: `src/components/Tracks.js`
- Bio: `src/components/Bio.js`
- Instagram videos: `src/components/Videos.js`
- Social and booking links: `src/components/Social.js`
- Hero, nav and footer: `src/components/Layout.js`
- Styles: `styles/globals.css`
- Images: `public/assets/` (logo, background, Melting Point cover)
