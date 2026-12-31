# Beskidy & Velo Soła — Cycling Tour Website

A personal cycling tour landing page (**front-end in Polish**, **project documentation and codebase workflow in English**), built to run locally and deploy cleanly via Docker.

The first prototype closely replicates the editorial, vertically stretched layout and interactive feel of the benchmark site (**Go Girl**), incorporates a vertical expandable day/hour itinerary inspired by **Sport Adventure**, and is populated with authentic **Beskidy & Velo Soła** trip content sourced from **Via Verde** along with personal photography and vector elevation profiles.

---

## Reference Links

| Role | URL | Purpose |
| --- | --- | --- |
| **Primary Design Benchmark** | https://gogirl.cc/maroko-wybrzeze-atlantyku-oboz-gravelowy/ | 1-to-1 reference for vertical rhythm, full-bleed stretched composition, typography (`Bebas Neue` + `Lato`), section order, gallery lightbox, and FAQ/booking UX |
| **Timeline Inspiration** | https://sportadventure.pl/wyprawa/chiny-rowerem/ | Inspiration for the vertical expandable timeline (`days` / `hours`) in the trip itinerary |
| **Content Source (Polish copy)** | https://viaverde.com.pl/wyprawa/velo-sola/ | Source for trip title, subtitle, route stats (`360 km`, `4,200 hm`), attractions, 8-day program (6 riding stages), inclusions/exclusions, guide info, and FAQs |

---

## Client Requirements (Translated & Structured)

### Visual & Layout Direction
- **Go Girl-inspired 1-to-1 first prototype:** Vertically stretched editorial style, full-width sections and photography, generous whitespace, and smooth scroll/expand interactions.
- **Color Palette:** Clean **white (`#FFFFFF`)** base background paired with **light purple / lavender** accents on selected sections, cards, icons, and highlights.
- **Typography & Icons:** Bold condensed uppercase headings paired with clean readable body copy (matching Go Girl's `Bebas Neue` + `Lato` pairing) and cohesive minimalist cycling/travel icons.
- **Language Split:** All visible website copy in **Polish**; all repo docs, code comments, and engineering workflow in **English**.

### Content & Features
- **Hero Section:** Full-width panoramic lake photo (`Panoramic_main_picture.jpeg`), trip title (*Beskidy & Velo Soła*), subtitle, dates (`31.07.2027 – 07.08.2027`), and primary CTA.
- **At-a-Glance Highlights (*Co Cię czeka?*):** Icon cards covering distance (`360 km`), elevation (`4,200 hm`), transport, accommodation, meals, and support van.
- **Day-by-Day Program (Expandable Vertical Timeline):** Days 1–8 structured as an expandable vertical path/line showing daily stages, distances, elevation gains, and a daily hourly rhythm (inspired by Sport Adventure).
- **Elevation Profiles:** Vector SVG elevation profiles (`Height_gradients_tour/Day 01.svg` – `Day 06.svg`) integrated directly into the 6 riding stages (Days 2–7).
- **Route Map:**
  - *Prototype (Phase 1):* Static route overview image (`Pictures_website/Beskidy_trasa VELO.png`) / Komoot map preview.
  - *Next Iteration (Phase 2):* Replace the static image with an **interactive map** — evaluate Komoot's embed widget (redirect/iframe) and API availability (free tier vs. paid), or use an open interactive alternative such as **Leaflet / MapLibre with GPX tracks** so users can zoom, pan, and inspect route points natively.
- **Attractions & Highlights:** Key stops and sights sourced from the Via Verde trip description (Pszczyna, Goczałkowice / Śląskie Morze, WTR, Ustroń, Wisła, Kubalonka, Trójwieś & Trójstyk, Velo Soła, Żywiec Brewery Museum, Góra Żar, Bielsko-Biała, Salmopol).
- **About the Tour Guide (*O kierowniku wycieczki*):** Dedicated guide spotlight featuring `Tour_guide.jpeg` (Artur).
- **Photo Gallery:** Stretched/masonry gallery with lightbox viewer populated with personal photos from `Pictures_website/`.
- **Booking / Inquiry Form & FAQ:** Reservation CTA section with a clean Polish inquiry form plus expandable FAQ accordions (inclusions, exclusions, gear checklist, bike transport rules, fitness level).

---

## Project Assets

- `Panoramic_main_picture.jpeg` — Hero panoramic banner (lake view).
- `Tour_guide.jpeg` — Tour guide portrait.
- `Height_gradients_tour/Day 01.svg` … `Day 06.svg` — 6 vector elevation profiles corresponding to the 6 cycling stages (Days 2–7).
- `Pictures_website/` — 22 tour photos plus route overview map (`Beskidy_trasa VELO.png`).

---

## Tech Stack & Justification

**Selected Stack:** **React + TypeScript + Vite + Tailwind CSS** (served via **Nginx** in a multi-stage **Docker** container).

### Why This Stack Fits Best
1. **Closest visual fidelity to Go Girl without WordPress bloat:**
   `gogirl.cc` is built on WordPress + Elementor Pro, which requires PHP, MySQL, and commercial page-builder plugins while shipping heavy generated CSS/JS. Rebuilding the same layout in **React + Tailwind CSS** lets us reproduce Go Girl's exact full-bleed stretched composition, `Bebas Neue` + `Lato` typography, sticky navigation, lightbox gallery, and smooth scroll/accordion interactions cleanly with zero CMS overhead.
2. **Modular 1-to-1 section architecture & clean Polish content separation:**
   Every benchmark section (`Hero`, `Highlights`, `Timeline`, `ElevationProfile`, `RouteMap`, `Attractions`, `TourGuide`, `Gallery`, `BookingForm`, `Faq`) maps to an isolated React component, while all Polish trip copy lives in a single typed data module (`src/data/trip.ts`). Updating text, swapping photos, or adding a second tour later requires editing data rather than markup.
3. **First-class support for vector SVGs & interactive maps:**
   React renders the 6 `.svg` elevation profiles crisply at any viewport size (with easy color theming to match the light-purple palette) and makes upgrading the Phase 1 route image to an interactive Komoot embed or Leaflet + GPX map in Phase 2 straightforward.
4. **Fast local workflow & minimal Docker container:**
   Vite provides instant local HMR (`npm run dev`) and compiles to static HTML/CSS/JS assets. A multi-stage `Dockerfile` (`node:22-alpine` builder → `nginx:alpine` runtime) produces a lightweight (~30 MB), production-ready container with no runtime database or Node server required.

### Alternatives Considered
- **Plain static HTML/CSS/JS:** Minimal initial setup, but maintaining 8 expandable timeline days, 6 elevation profiles, a 22-photo lightbox gallery, and interactive forms/accordions without components becomes repetitive and harder to extend to interactive maps.
- **Next.js:** Great for server-rendered multi-page apps with backend APIs, but adds unnecessary runtime complexity for a focused single-tour landing page that runs cleanly as a static Nginx container.

---

## Running Locally

### Prerequisites
- Node.js 20+ and npm (for local development)
- Docker & Docker Compose (for containerized runs)

### Development Server
```bash
npm install
npm run dev
```
Open `http://localhost:5173/`.

### Production Bundle
```bash
npm run build
npm run preview
```

### Containerized Run (Docker + Nginx)
```bash
docker compose up --build
```
Open `http://localhost:8080/` (health endpoint available at `http://localhost:8080/healthz`).

Or build and run directly with Docker:
```bash
docker build -t beskidy-velo-sola .
docker run --rm -p 8080:80 beskidy-velo-sola
```

> `.dockerignore` excludes the raw ~108 MB source folders (`Pictures_website/`, `Height_gradients_tour/`, etc.) so the container only ships the web-optimized assets from `public/`.

---

## Git & Branching Workflow

- **Windows devices -> `artur` branch only:** Any commits and pushes made from a Windows device must go to the **`artur`** branch (`origin/artur`), **never directly to `main`**. This keeps `main` clean so changes made on Windows can be reviewed and merged into `main` later.
- **Syncing & pushing from Windows:**
  ```bash
  git checkout artur
  git fetch origin
  git merge origin/main
  # after committing changes:
  git push -u origin artur
  ```
- **Windows PowerShell note:** If PowerShell script execution policy blocks `npm` (`npm.ps1`), use `npm.cmd` instead (for example `npm.cmd run dev` or `npm.cmd run build`).

---

## Implementation Status

### Stage 1 — Project Scaffolding & Design System (Done)
- Initialized Vite + React + TypeScript + Tailwind CSS at the repo root with `.gitignore`.
- Generated web-optimized copies of raw photography into `public/images/` and re-themed vector SVG elevation profiles into `public/elevation/` while keeping raw root folders untouched.
- Configured Go Girl's typography pairing (`Archivo`, `Bebas Neue`, `Montserrat`, `Poppins`, `Lato`) and the **white (`#FFFFFF`) + muted light purple (`#E2D9F0` / `#F6F3FA`)** color palette.
- Structured all Polish trip copy from Via Verde into `src/data/trip.ts`.

### Stage 2 — Core Go Girl 1-to-1 Layout (Done)
- Sticky navigation bar with scroll-spy active links and mobile drawer (`src/components/Navbar.tsx`).
- Full-bleed panoramic Hero (`src/components/HeroSection.tsx`), concise opening overview (`src/components/IntroSection.tsx`), unboxed 6-column *Co Cię czeka?* band (`src/components/HighlightsSection.tsx`), edge-to-edge 6-photo stretched tile strip (`src/components/ExperienceStripSection.tsx`), interactive *Koncepcja i noclegi* + *Atrakcje* (`src/components/AttractionsConceptSection.tsx`), and *Wyjazd poprowadzi* spotlight (`src/components/TourGuideSection.tsx`).

### Stage 3 — Expandable Vertical Timeline, Elevation Profiles & Map (Done)
- Fused Sport Adventure's alternating vertical spine with Go Girl's expandable day toggles (`src/components/ProgramTimelineSection.tsx`), inline zoomable vector SVG elevation profiles for Days 2–7, and the `08:00 – 21:00` hourly daily rhythm rail.
- Built the route map section (`src/components/RouteMapSection.tsx`) with Komoot overview zoom, interactive 6-stage switcher, live elevation preview, and jump-to-day synchronization.

### Stage 4 — Gallery, Booking Form, FAQ & Polish (Done)
- Full-bleed stretched 4-column `3:2` gallery (`10px` gap) with keyboard-accessible lightbox (`src/components/GallerySection.tsx`).
- Go Girl–style price & conditions card + Polish reservation inquiry form with live total calculation and client-side validation (`src/components/BookingSection.tsx`).
- Asymmetric 32%/68% FAQ accordion (`src/components/FaqSection.tsx`), footer navigation, focus styling, and `prefers-reduced-motion` support.

### Stage 5 — Containerization (Done) & Post-Prototype Roadmap
- Added multi-stage `Dockerfile` (`node:22-alpine` → `nginx:1.27-alpine`), `nginx.conf` (gzip, asset caching, SPA fallback, `/healthz`), `.dockerignore`, and `docker-compose.yml`.
- **Next iteration (deferred per client direction):** Replace the Komoot route overview image in `RouteMapSection.tsx` with a live interactive map (Komoot embed/API evaluation or Leaflet/MapLibre + GPX tracks).

### Future Scaling — Multi-Site Media & Repo Size (For Later)
- When the project expands to multiple tour websites with additional raw photo folders and reference link files, **media storage and Git repository size management will be addressed in a later iteration** (not blocking initial content creation).
- Planned considerations for later: avoiding large raw photo bloat in Git (and GitHub's 100 MB per-file limit) by segregating web-optimized assets per tour (e.g., `public/images/<trip>/`) and deciding whether raw source folders should be excluded via `.gitignore` or stored externally (e.g., cloud storage / Git LFS) before merging into `main`.
