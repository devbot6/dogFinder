# Project Research Summary

**Project:** DogFinder - Lost Pet Finder Website
**Domain:** Crisis-oriented Lost Pet Search Platform
**Researched:** 2026-04-14
**Confidence:** MEDIUM-HIGH

## Executive Summary

DogFinder is a crisis-oriented web platform helping reunite lost dogs with their owners. Unlike typical CRUD applications, this domain demands exceptional mobile performance (users search in panic at 3am), privacy-by-design (scammers actively target distressed pet owners), and graceful degradation when external APIs fail. Expert-built lost pet platforms share common patterns: visual-first design prioritizing photos, location-based search with fuzzy privacy protection, platform-mediated contact to prevent harassment, and prominent success stories that encourage users to update listing status.

The recommended approach leverages Next.js 15 with React Server Components for SEO-friendly SSR, Tailwind CSS 4 for responsive mobile-first design, and PostgreSQL full-text search with geo queries. External pet databases (PetFBI, Petco Love Lost) provide data aggregation, but architecture must never depend solely on any single API. The highest-risk pitfalls are exposing personal contact info publicly, storing exact home addresses, and building forms that overwhelm users in crisis state.

## Key Findings

### Recommended Stack

Next.js 15 with App Router is the foundation—React Server Components by default deliver SEO-friendly HTML with minimal JavaScript, while client components handle interactivity. Turbopack provides 700x faster cold starts during development. Tailwind CSS 4's CSS-first configuration and Lightning CSS engine deliver 5x faster builds with excellent mobile breakpoints. Motion handles scroll animations and page transitions with a 30KB bundle (vs GSAP's 60KB).

**Core technologies:**
- **Next.js 15.x** — React framework with App Router, ISR, Turbopack — industry standard for SEO-critical React apps
- **React 19.x** — Ships with Next.js 15, full RSC support
- **TypeScript 5.x** — Non-negotiable for maintainability
- **Tailwind CSS 4.x** — CSS-first config, Lightning CSS, mobile-first breakpoints
- **Motion 12.x** — Declarative animations, tree-shakeable
- **TanStack Query 5.x** — Client-side caching for search, filters, optimistic updates
- **PostgreSQL 17+** — Full-text search (tsvector + GIN), PostGIS for geo queries
- **Cloudflare R2** — Image storage via presigned URLs, no egress fees

### Expected Features

**Must have (table stakes):**
- Search by location (zip code, radius) — core discovery mechanism
- Search by species/type (dogs) — primary filter
- Photo upload — essential for pet identification
- Pet profile with basic fields — breed, color, size, gender, dates
- Report lost dog form — one of two core user actions
- Report found dog form — second core user action
- Listing detail page — full info and contact
- Mobile-responsive design — high mobile usage in crisis
- Contact via email relay — privacy-safe communication
- Public database integration (PetFBI) — validates aggregation concept

**Should have (competitive differentiators):**
- Interactive map with pins — visual geo-discovery
- Email alerts for saved searches — ongoing engagement
- Success stories / Happy Reunions — emotional trust building
- PDF flyer generation with QR codes — offline distribution
- Social sharing buttons — amplify reach

**Defer (v2+):**
- AI photo matching — explicitly deferred, very high complexity
- Multi-database aggregation (PetFBI + Petco + shelters) — depends on v1 success
- Push notifications — requires PWA or native app
- User accounts required — adds friction; guest-first approach
- Real-time chat — moderation burden, scam risks

### Architecture Approach

Next.js App Router with hybrid rendering: public pages use ISR for fast delivery and SEO, detail pages use SSR for fresh data and search indexing, dashboard uses CSR. Route Handlers proxy external APIs (PetFBI) keeping credentials server-side. Server Components fetch directly from PostgreSQL, passing data to client islands only for interactivity (forms, animations, filters). No global state manager needed for MVP—Server Actions handle mutations.

**Major components:**
1. **Next.js App Router** — SSR/ISR pages, API routes, Server Components
2. **Listing Service** — CRUD operations, caching, data validation
3. **Search Service** — PostgreSQL full-text + geo queries with BM25 ranking
4. **External API Sync** — PetFBI aggregation with graceful degradation
5. **Image Storage** — R2 presigned URLs, CDN delivery, client-side compression

### Critical Pitfalls

1. **External API dependency without fallback** — Petfinder deprecated their API Dec 2025. Never build single points of failure. Cache aggressively, build manual entry fallback, show "last updated" timestamps.

2. **Exposing personal contact info publicly** — Scammers systematically scrape lost pet posts. Never display full phone numbers. Use platform-mediated messaging with masked contact.

3. **Map integration revealing exact home addresses** — Privacy policies from Pet FBI, AKC Reunite warn about this. Never show exact coordinates. Use 1-2 mile radius fuzzing minimum.

4. **Stale listings never getting archived** — Outdated "lost" dogs erode trust. Implement auto-archive (7-30 day TTL), prominent "Mark as Found" flow, status indicators.

5. **Confusing UX in high-stress context** — Users are panicking, checking at 3am on mobile. Reduce to 3 taps maximum to post. Prioritize Report Lost, Report Found, Search. Test with users in simulated crisis conditions.

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 1: Foundation
**Rationale:** Infrastructure must be solid before features. Mobile-first, privacy-by-design, and graceful API degradation are architectural requirements—not afterthoughts.
**Delivers:** Next.js project with App Router, PostgreSQL schema, basic CRUD, mobile-responsive shell, privacy controls, image handling
**Addresses:** All P1 features from FEATURES.md (search basics, photo upload, report forms, listing detail)
**Avoids:** Pitfalls 1, 2, 4, 7, 8 — API fallback strategy, masked contact, fuzzy locations, image compression, real-device mobile testing

### Phase 2: Search & Discovery
**Rationale:** Core value proposition is finding lost dogs. Search quality determines whether the product works.
**Delivers:** PostgreSQL full-text search, geo queries, filter components, search results page with ISR
**Uses:** pg_textsearch or pg_vector for BM25 ranking, PostGIS for distance calculations
**Implements:** Search Service, optimized indexes (GIN for tsvector)

### Phase 3: External Aggregation
**Rationale:** Value multiplies with data coverage. PetFBI integration validates the aggregation concept before expanding to more sources.
**Delivers:** PetFBI API proxy, data normalization, caching strategy, fallback for API failures
**Avoids:** Pitfall 1 — API ToS review, graceful degradation, cached fallback data

### Phase 4: User Features & Notifications
**Rationale:** After core search works, enable user engagement and ongoing value.
**Delivers:** User dashboard, email alerts for saved searches, PDF flyer generation, social sharing
**Prerequisites:** Authentication system (guest-first), listing CRUD complete

### Phase 5: Polish & Scale
**Rationale:** Performance optimization and emotional engagement after core loop is validated.
**Delivers:** PWA features (service worker, offline), success stories section, animations (Motion), map view
**Avoids:** Pitfalls 5, 9 — crisis UX testing, local SEO structured data

### Phase Ordering Rationale

- **Foundation before search:** Mobile performance, image handling, and privacy controls are architectural—impossible to retrofit cleanly
- **Search before aggregation:** Build search quality on own data first; external data adds volume but same UX patterns
- **Aggregation before user features:** Without comprehensive listings, saved searches and notifications have low value
- **Polish last:** Animations, map view, success stories enhance trust but don't drive core reunification metric

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 3 (External Aggregation):** PetFBI API stability, rate limits, data normalization edge cases
- **Phase 4 (User Features):** Auth provider selection, email service requirements, PDF generation library

Phases with standard patterns (skip research-phase):
- **Phase 1 (Foundation):** Next.js App Router patterns well-documented
- **Phase 2 (Search):** PostgreSQL full-text search has official docs

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Next.js 15, Tailwind 4, Motion 12 — verified with official docs and recent release notes |
| Features | HIGH | Competitor analysis of PetFBI, Petco Love Lost, PawBoost; industry best practices from multiple sources |
| Architecture | MEDIUM | Patterns are standard, but PostgreSQL geo search implementation needs validation with test data |
| Pitfalls | MEDIUM-HIGH | Based on real incidents (Petfinder outage, Pet FBI privacy policy), but new domain edge cases likely exist |

**Overall confidence:** MEDIUM-HIGH

### Gaps to Address

- **Geocoding provider:** Not specified in research. Nominatim (free) vs Mapbox (paid) tradeoff needs decision during implementation planning.
- **PetFBI API limits:** Request limits, authentication requirements, widget vs API approach needs clarification with Pet FBI directly.
- **Real device testing:** Mobile UX in crisis conditions cannot be validated through documentation—needs user testing phase.
- **Reunification metrics:** Success measurement undefined. Need to define what "successful reunification" means for tracking.

## Sources

### Primary (HIGH confidence)
- Next.js 15 Official Release Notes (2024-10-21) — App Router, Turbopack, React 19 support
- Next.js Official Documentation — Server Components, ISR, rendering strategies
- Tailwind CSS v4 Official Blog (2025-01-22) — CSS-first config, Lightning CSS
- Motion.dev Official Docs — 3.6M weekly downloads, declarative animations
- Pet FBI Widget Documentation (September 2025) — Official integration docs

### Secondary (MEDIUM confidence)
- Petco Love Lost data inclusion policy — shelter integration patterns
- PawBoost competitor analysis — alert and sharing features
- PostgreSQL Full-Text Search docs — search patterns
- Cloudflare R2 Presigned URLs docs — image upload architecture
- DocuPet 2025 Reunification Insights Report — stale listing problem

### Tertiary (LOW confidence)
- Petfinder API deprecation (December 2025) — used to infer general API volatility, needs validation for current state
- Pet Search Alliance scammer tactics research — patterns inferred, no technical implementation details

---
*Research completed: 2026-04-14*
*Ready for roadmap: yes*
