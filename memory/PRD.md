# ClickBee Media — PRD

## Original problem statement
Build a production-ready, cinematic dark-mode website for ClickBee Media (digital marketing, creative production and business growth agency): obsidian darkness, honey-gold rim lighting, cinema-viewfinder framing, editorial typography, scroll-driven storytelling, "Real-Talk" verbatim copy. 4 pages: Home, About, Why Us, Services. Global navbar, Book My Free Call modal (Name, Business Name, Phone/WhatsApp, What's holding you back? + WhatsApp fallback), showreel lightbox, floating WhatsApp pill, consent-gated GA4/GTM/Meta Pixel placeholders. Strict rule: no invented clients, numbers, testimonials, team, contacts; [BRACKETED] placeholders render as dashed-gold studio blocks. (Full brief in the first message of the conversation.)
Follow-up: "can you make a scrolling animation of services and hover effects and cinematic hero section"

## Architecture
- React (CRA + craco) + Tailwind 3 + framer-motion + GSAP ScrollTrigger + Lenis + lucide-react; FastAPI + MongoDB
- Copy: `src/data/copy.js`; tokens: `src/styles/tokens.css`; analytics: `src/lib/analytics.js`
- Backend: `POST /api/leads` stores booking requests in the `leads` collection (no admin view yet)
- Logo: transparent cut of the uploaded logo at `public/brand/clickbee-logo.png`; favicon `public/favicon.svg`
- Stock photos (Unsplash) saved in `public/media`, shown with a grayscale + gold treatment

## Implemented (2026-12-13)
- Home: shutter-open viewfinder hero (masked headline, 3D tilt frames, REC timecode, AF-lock, lens flare, focus pull, cursor spotlight, scroll letterbox + dolly zoom), trust strip placeholders, editorial marquee, pain points, 6-pillar bento (tilt + cursor-lit borders), scroll-velocity services reel, GSAP pinned funnel filmstrip (stacked version on mobile), work frames + lightbox, testimonial placeholders, CTA
- About, Why Us (comparison table/cards, FAQ accordion), Services (stacking scroll-scaled pillar cards with sticky index, 8-service tabbed explorer)
- Booking modal → backend, WhatsApp pill/buttons (placeholder toast), cookie consent bar, per-route titles/descriptions, reduced-motion support

## Backlog
- P0: real WhatsApp link, GA4/GTM/Pixel IDs, real numbers/projects/testimonials/team, contract policy
- P1: private admin page to view booking requests; email notification on new booking
- P2: real showreel video in lightbox; SEO sitemap/OG images

## Static conversion (Dec 2026)
- Frontend no longer calls the backend. Booking form opens WhatsApp with details pre-filled (`bookingWhatsAppUrl` in BookingModal.js), using `WHATSAPP_LINK` in `src/data/copy.js` (still a placeholder; form shows a clear "not connected" message until set).
- `/api/leads` endpoint and Lead models removed from backend/server.py.
- Static hosting: `yarn build` in /frontend outputs `build/` (also writes 404.html SPA fallback); `public/_redirects`, `frontend/vercel.json`, root `netlify.toml` added. Site assumes hosting at domain root.
- Code pushed earlier to github.com/VigneshJambula/clickbee-media (static changes not yet pushed).
- Backlog: set real WhatsApp link, real GA4/GTM/Meta IDs, real projects/testimonials; decide on Emergent platform scripts in public/index.html for external hosting.
- Thank-you screen: after booking, modal shows branded 3-step next-steps screen with 'Open WhatsApp again' (Success in BookingModal.js).
