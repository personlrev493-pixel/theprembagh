# The Prem Bagh website: build plan

Single-page Next.js site built from the Figma design **Look B · Garden Fresh**
(file `dpmZmNQldFW2KmEXoMHsOA`, desktop frame `16:2`, plus mobile and open-menu frames).
No login, payments or bookings: enquiries go by WhatsApp or the Web3Forms form.

## Stack

| Need | Choice |
|------|--------|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS 4, Garden Fresh tokens in `src/app/globals.css` |
| Fonts | Fraunces (display, SOFT 0 / WONK 1) + DM Sans via `next/font/google` |
| Animation | Motion (`motion/react`): hero wipe, tab crossfade, word-by-word quote reveal |
| Carousels | Embla (`embla-carousel-react` + autoplay): room photos, Instagram row, mobile rows |
| Lightbox | `yet-another-react-lightbox`: gallery full-screen view |
| Icons | `lucide-react` |
| Enquiry form | Web3Forms (plain `fetch`, key in `.env.local`) |
| Hosting | Vercel (later) |

## Folder structure

```
src/
  app/
    layout.tsx          fonts, metadata
    page.tsx            the one page, sections in Figma order
    globals.css         colour/font tokens
  config/site.ts        WhatsApp number, Instagram handle, email, map: fill in TODOs
  content/
    photos.ts           the 19 photo slots (P01–P19), hero order, gallery layout
    copy.ts             all page text, rooms, amenities, reviews
  components/
    layout/             Navbar (pill + mobile menu), MobileBottomBar, FloatingWhatsApp
    sections/           Hero, Highlights, Story, Rooms, Amenities, Gallery,
                        Instagram, Reviews, Location, Enquiry, Footer
    forms/EnquiryForm   Web3Forms form
    motion/             ScrollRevealQuote (word-by-word reveal)
    ui/                 Photo (placeholder until ready), Section, Button
public/images/          farmhouse photos (see README.md there for file names)
```

## Section → Figma map

| # | Section | Component | Figma node | Interaction |
|---|---------|-----------|-----------|-------------|
| 01 | Hero, inset slideshow | `Hero` | 16:4 | P01→P02→P03 wipe up; 24s spinning 5.0 badge; slide picker |
| 02 | Stay, highlights bento | `Highlights` | 16:60 | Hover: photo scales to 1.04 (300ms) |
| 03 | Story | `Story` | 16:130 | Quote fills grey → ink word by word on scroll |
| 04 | Rooms, tabs | `Rooms` | 16:153 | Tab crossfades photo + details |
| 05 | Amenities | `Amenities` | 16:195 | Title column sticky |
| 06 | Gallery, masonry | `Gallery` | 16:300 | Click: lightbox, arrow keys, swipe |
| 07 | Instagram | `Instagram` | 16:337 | Live feed embed (e.g. Behold), arrows |
| 08 | Reviews | `Reviews` | 16:396 | Swipe row on mobile |
| 09 | Location | `Location` | 16:462 | Google Map embed + directions |
| 10 | Enquiry | `Enquiry` + `EnquiryForm` | 16:479 | Web3Forms → owner's domain inbox |
| 11 | Footer | `Footer` | 16:538 | — |
| — | Floating WhatsApp | `FloatingWhatsApp` | 16:550 | Desktop only |
| — | Mobile bottom bar | `MobileBottomBar` | mobile frame | "Check your dates" + WhatsApp |

## Build order (next steps)

1. **Done:** scaffold, dependencies, tokens, fonts, section stubs with Figma copy.
2. Match each section to Figma pixel by pixel, desktop first, then the mobile frame.
3. Hero wipe slideshow + spinning badge (Motion).
4. Mobile menu to match the open-menu frame.
5. Room photo carousels and Instagram row (Embla).
6. Add real photos as they arrive (`public/images`, flip `ready: true`).
7. Hook up Web3Forms key, Instagram feed, Google Map pin.
8. SEO (Open Graph image, LocalBusiness schema), accessibility and Lighthouse pass.
9. Deploy to Vercel and connect the domain.

## Still needed from the owner

- WhatsApp Business number → `src/config/site.ts`
- Instagram handle → `src/config/site.ts`
- Domain email + Web3Forms key → `.env.local`
- Exact Google Maps pin
- Full review texts and Story paragraph (currently shortened, marked TODO in `copy.ts`)
- The 19 photos
