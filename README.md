# Khmer Wedding Invitation · ធៀបអញ្ជើញមង្គលការ

A premium digital invitation for a traditional Cambodian wedding, built with
Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Motion.

Guests open an animated wax-sealed envelope. A 3D invitation card emerges, and
then they enter the site: hero, countdown, ceremony timeline, venue and map,
photo gallery, wishes, and closing.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Reusing the template for another wedding

1. **Edit `src/config/wedding.ts`.** Every name, date, ceremony, venue, photo,
   contact, and label is set there. No component has wedding content hardcoded.
2. **Replace the images in `public/images/`.**
   - `couple.svg` is the hero portrait. Use any `jpg`/`png`/`webp` and update
     `hero.couplePhoto.src`, `width`, and `height`.
   - `gallery/*.svg` are the gallery photos. Update `gallery.photos` with each
     photo's real `width`/`height` so the masonry layout keeps its proportions.
   - Real photos are optimised automatically by `next/image`.
3. **Set the date.** `date.iso` (with timezone offset) drives the countdown and
   the "add to calendar" link. The `display*` fields are the text shown to guests.
4. **Set the map.** `venue.mapsUrl` opens Google Maps. `venue.mapsEmbedUrl` is
   the embedded map: use the URL from Google Maps → Share → Embed a map, or
   `https://www.google.com/maps?q=<place>&output=embed`.

### Personalised links

Add `?to=` to address a guest by name on the envelope:

```
https://your-site.com/?to=លោក សុខា
```

### Connecting wishes to a backend

`src/lib/wishes.ts` defines a `WishesRepository` interface. The demo
implementation stores wishes in the guest's browser (localStorage). To use a
real API, write an implementation whose `list()`/`create()` call your endpoint
and export it as `wishesRepository`. The UI needs no other changes.

## Project structure

```
src/
  app/              layout (fonts, metadata), page, global styles
  components/
    invitation/     OpeningEnvelope, InvitationCard, WaxSeal
    layout/         WeddingExperience (envelope → site), SectionNav
    sections/       Hero, Countdown, Schedule, Venue, Gallery, Wishes, Footer
    ui/             Khmer ornaments (SVG), particles, petals, buttons, lightbox…
  config/wedding.ts all wedding content
  lib/              utilities, hooks, motion presets, wishes repository
  types/wedding.ts  configuration types
public/images/      couple portrait and gallery placeholders
```

## Design notes

- **Typography:** Moul for traditional headings, Battambang for body text,
  Koulen for countdown numerals, Cormorant Garamond and Pinyon Script for Latin
  accents. Khmer text has generous line-height and no letter-spacing, so
  stacked consonants render correctly.
- **Ornaments:** lotus, kbach flame-leaf, and scroll-work motifs drawn as SVG
  and painted with shared gold gradients (`components/ui/GoldDefs.tsx`).
- **Performance:** particles and petals are pure CSS transforms with
  deterministic positions. Scroll animations play once.
- **Accessibility:** respects `prefers-reduced-motion` (the envelope skips
  straight to the card, ambient motion is turned off). Content is
  server-rendered underneath the envelope, and without JavaScript the envelope
  is hidden. The lightbox supports the keyboard (← → Esc) and swipe.
