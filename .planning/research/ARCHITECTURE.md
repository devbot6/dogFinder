# Architecture Research

**Domain:** Lost Pet Finder Website
**Researched:** 2026-04-14
**Confidence:** MEDIUM

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                │
│  │   Mobile PWA   │  │  Desktop Web   │  │  Admin Portal  │                │
│  │  (Next.js SSR) │  │  (Next.js SSR) │  │ (AdminJS/Tailwind)│             │
│  └───────┬────────┘  └───────┬────────┘  └───────┬────────┘                │
│          │                    │                    │                          │
├──────────┴────────────────────┴────────────────────┴──────────────────────────┤
│                           API GATEWAY LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                    Next.js App Router (Route Handlers)                 │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │   │
│  │  │ /api/listings│  │ /api/search │  │ /api/upload │  │ /api/external│ │   │
│  │  │  (CRUD)     │  │  (queries)  │  │  (presigned)│  │  (PetFBI)  │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────────┤
│                           SERVICE LAYER                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                │
│  │ ListingService │  │ SearchService   │  │ ExternalAPISync│                │
│  │ (CRUD + cache) │  │ (PostgreSQL)   │  │ (PetFBI/Petco) │                │
│  └────────┬───────┘  └────────┬───────┘  └────────┬───────┘                │
│           │                    │                    │                          │
├───────────┴────────────────────┴────────────────────┴──────────────────────────┤
│                           DATA LAYER                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                   │
│  │  PostgreSQL    │  │    Redis       │  │   Cloudflare   │                   │
│  │  (Listings +    │  │  (API Cache +  │  │      R2        │                   │
│  │   Search Index) │  │   Sessions)   │  │  (Images)      │                   │
│  └────────────────┘  └────────────────┘  └────────────────┘                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Next.js App Router | SSR/ISR pages, API routes, server components | `app/` directory with RSC |
| Route Handlers | External API proxy, data normalization, auth | `app/api/` route handlers |
| Listing Service | CRUD operations, caching, data validation | `lib/services/listing.ts` |
| Search Service | Full-text search, geo queries, ranking | PostgreSQL + pg_textsearch |
| External API Sync | PetFBI/Petco aggregation, webhook updates | Cron jobs + API polling |
| Image Storage | Presigned URLs, CDN delivery | Cloudflare R2 + Workers |
| Database | Primary data store, search index | PostgreSQL 17+ with extensions |

## Recommended Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (public)/                 # Public pages (SSR/ISR)
│   │   ├── page.tsx             # Homepage
│   │   ├── listings/
│   │   │   ├── page.tsx         # Listing browse (ISR)
│   │   │   └── [id]/page.tsx    # Listing detail (SSR)
│   │   ├── search/page.tsx      # Search results (SSR)
│   │   └── report/
│   │       ├── lost/page.tsx     # Report lost dog form
│   │       └── found/page.tsx    # Report found dog form
│   ├── (protected)/             # Authenticated pages
│   │   ├── dashboard/page.tsx    # User dashboard
│   │   └── my-reports/page.tsx   # User's listings
│   ├── api/                     # Route Handlers
│   │   ├── listings/
│   │   │   ├── route.ts         # GET all, POST new
│   │   │   └── [id]/route.ts   # GET, PUT, DELETE single
│   │   ├── search/route.ts      # Search endpoint
│   │   ├── upload/
│   │   │   └── presign/route.ts # Presigned URL generation
│   │   └── external/
│   │       ├── petfbi/route.ts  # PetFBI widget proxy
│   │       └── sync/route.ts    # Manual sync trigger
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # shadcn/ui primitives
│   ├── listing/                 # Listing-specific components
│   │   ├── ListingCard.tsx      # Card with image, key info
│   │   ├── ListingGrid.tsx      # Responsive grid
│   │   ├── ListingDetail.tsx    # Full listing view
│   │   └── ListingFilters.tsx    # Filter sidebar
│   ├── search/
│   │   ├── SearchBar.tsx        # Main search input
│   │   ├── GeoSearch.tsx        # Map-based search
│   │   └── FilterPanel.tsx      # Advanced filters
│   ├── forms/
│   │   ├── ReportLostForm.tsx   # Lost dog report
│   │   └── ReportFoundForm.tsx  # Found dog report
│   └── layout/
│       ├── Header.tsx           # Navigation
│       ├── Footer.tsx           # Links, legal
│       └── MobileNav.tsx        # Mobile menu
├── lib/
│   ├── db/
│   │   ├── index.ts             # Prisma client
│   │   └── schema.prisma        # Database schema
│   ├── services/
│   │   ├── listing.ts           # Listing CRUD
│   │   ├── search.ts            # Full-text + geo search
│   │   └── external.ts         # External API clients
│   ├── storage/
│   │   └── r2.ts                # R2 presigned URL generation
│   └── utils/
│       └── geo.ts               # Geocoding helpers
├── hooks/                       # React hooks (client components)
│   ├── useListings.ts           # Listing data fetching
│   └── useSearch.ts             # Search with debounce
└── types/
    └── index.ts                 # TypeScript types
```

### Structure Rationale

- **`app/`**: Next.js App Router handles SSR/ISR automatically. Public pages use ISR for fast delivery; detail pages use SSR for fresh data.
- **`components/ui/`**: shadcn/ui primitives are client components; isolated for easy updates.
- **`components/listing/`**: Server Components fetch data directly; pass to client for interactivity.
- **`lib/services/`**: Server-only business logic, hides API keys and secrets.
- **`app/api/`**: Route Handlers proxy external APIs and handle uploads, keeping credentials server-side.

## Architectural Patterns

### Pattern 1: Server Components First

**What:** Next.js App Router defaults to Server Components. Only add `'use client'` when interactivity requires it.
**When to use:** All pages and components by default. Use client components only for: forms, animations, event listeners, browser APIs.
**Trade-offs:**

```typescript
// app/listings/page.tsx — Server Component (default)
// This runs on the server, sends no JS to client
export default async function ListingsPage() {
  const listings = await getRecentListings(); // Direct DB access
  return <ListingGrid listings={listings} />;
}

// components/listing/ListingCard.tsx — Client Component (only when needed)
'use client';
export function FavoriteButton({ listingId }: { listingId: string }) {
  // Interactive, needs browser state
  const [favorited, setFavorited] = useState(false);
  return <button onClick={() => setFavorited(!favorited)}>...</button>;
}
```

### Pattern 2: Hybrid Rendering Strategy

**What:** Different pages use different rendering strategies based on content freshness and personalization needs.
**When to use:** Apply per-route based on data requirements.
**Trade-offs:**

| Page | Strategy | Rationale |
|------|----------|-----------|
| Homepage | SSG/ISR | Static content, should load instantly |
| `/listings` | ISR (5 min) | Public data, changes frequently |
| `/listings/[id]` | SSR | Fresh data critical for SEO, dynamic |
| `/search` | SSR | Query-dependent, can't cache |
| `/report/*` | SSR | Form state, user-specific |
| `/dashboard` | CSR | Authenticated, no SEO value |

### Pattern 3: External API Proxy Pattern

**What:** Route Handlers fetch from external APIs (PetFBI, Petco Love Lost), normalize response, cache results.
**When to use:** When aggregating third-party data that may have rate limits or CORS issues.
**Trade-offs:**

```typescript
// app/api/external/petfbi/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const zip = searchParams.get('zip');
  
  // Fetch from PetFBI widget API (their recommended integration)
  const response = await fetch(
    `https://petfbi.org/api/reports?zip=${zip}&type=lost,dog`,
    { 
      next: { revalidate: 300 }, // Cache 5 minutes
      headers: { 'Accept': 'application/json' }
    }
  );
  
  const data = await response.json();
  
  // Normalize to our schema
  const normalized = data.reports.map(normalizePetFBIReport);
  
  return NextResponse.json(normalized);
}
```

### Pattern 4: Presigned URL Image Upload

**What:** Browser uploads images directly to R2 using server-generated presigned URLs. Server never touches the file.
**When to use:** Any image upload feature. Keeps server load low, enables progress tracking.
**Trade-offs:**

```typescript
// lib/storage/r2.ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function generateUploadUrl(filename: string, contentType: string) {
  const key = `listings/${crypto.randomUUID()}-${filename}`;
  
  const command = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET,
    Key: key,
    ContentType: contentType,
  });
  
  const url = await getSignedUrl(r2Client, command, { expiresIn: 300 });
  
  return { uploadUrl: url, key };
}

// app/api/upload/presign/route.ts
export async function POST(req: Request) {
  const { filename, contentType } = await req.json();
  
  // Validate before signing
  if (!isAllowedImageType(contentType)) {
    return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
  }
  
  const { uploadUrl, key } = await generateUploadUrl(filename, contentType);
  return NextResponse.json({ uploadUrl, key });
}
```

## Data Flow

### Request Flow: Browse Listings

```
[User visits /listings]
    ↓
[Next.js ISR checks cache]
    ↓ (cache miss or expired)
[Server Component fetches from PostgreSQL]
    ↓
[PostgreSQL returns listings with full-text search + geo filter]
    ↓
[Next.js renders page, caches HTML]
    ↓
[Browser receives full HTML (SEO-friendly)]
    ↓
[React hydrates interactive elements]
```

### Request Flow: Search with Geo

```
[User enters "labrador" + "90210" + 25 miles]
    ↓
[SearchBar component (client) submits to /api/search]
    ↓
[Route Handler parses query, validates params]
    ↓
[SearchService executes PostgreSQL query]
    ↓
-- PostgreSQL --
  1. Full-text search: WHERE search_vector @@ websearch_to_tsquery('labrador')
  2. Geo filter: WHERE ST_DWithin(location, ST_MakePoint(-118.4, 34.1), 40233) -- 25 miles in meters
  3. Order by: ts_rank(search_vector, query) DESC, distance ASC
    ↓
[Results returned with distance calculated]
    ↓
[Route Handler normalizes response]
    ↓
[Client updates search results]
```

### Request Flow: Report Lost Dog

```
[User fills ReportLostForm]
    ↓
['use server' action validates + saves]
    ↓
[1. Create listing in PostgreSQL]
    ↓
[2. Generate presigned URL for image]
    ↓
[3. Return URL to client]
    ↓
[Client uploads image directly to R2]
    ↓
[On upload complete, update listing with image URL]
    ↓
[Trigger external API sync (PetFBI webhook)]
    ↓
[Return success, redirect to listing page]
```

### State Management

```
┌─────────────────────────────────────────────────────┐
│                 Server State (Database)              │
│  - Listings, Users, Reports                         │
│  - Source of truth, always fresh on server           │
└─────────────────────────┬───────────────────────────┘
                          ↓ fetch
┌─────────────────────────┴───────────────────────────┐
│              React Server Components                │
│  - Fetch directly from DB                           │
│  - Render to HTML                                    │
└─────────────────────────┬───────────────────────────┘
                          ↓ props
┌─────────────────────────┴───────────────────────────┐
│              Client Components (Island)              │
│  - useState for local UI state                       │
│  - Server Actions for mutations                       │
│  - NO global state manager needed for MVP            │
└─────────────────────────────────────────────────────┘
```

### Key Data Flows

1. **External Data Aggregation:** PetFBI API → Route Handler → Normalize → PostgreSQL (cache) → Server Component → UI
2. **Image Upload:** User selects file → Request presigned URL → Upload to R2 → Store key in PostgreSQL → Display via R2 CDN URL
3. **Search:** User input → Debounced search → Server Component fetch → PostgreSQL full-text + geo → Ranked results → UI

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-1K users | Monolith Next.js, single PostgreSQL, no Redis needed |
| 1K-10K users | Add Redis for API response caching, consider R2 CDN |
| 10K-100K users | Add database read replicas, optimize search indexes |
| 100K+ users | Shard by geography, consider Elasticsearch for search |

### Scaling Priorities

1. **First bottleneck:** Database connection pooling (Prisma + PgBouncer)
   - Fix: Use connection pooling, limit concurrent queries

2. **Second bottleneck:** Full-text search performance
   - Fix: GIN index on tsvector, pg_textsearch with BM25 ranking

3. **Third bottleneck:** Image serving latency
   - Fix: R2 with Cloudflare CDN, proper cache headers

## Anti-Patterns

### Anti-Pattern 1: All Client Components

**What people do:** Marking everything `'use client'` for simplicity.
**Why it's wrong:** Sends large JS bundles to browser, hurts SEO, poor Core Web Vitals.
**Do this instead:** Use Server Components by default. Only add `'use client'` for:
- Form components with user input
- Components using browser APIs (window, localStorage)
- Interactive components (tabs, modals, carousels)

### Anti-Pattern 2: Client-Side API Calls for SEO-Critical Data

**What people do:** Fetching listing data in `useEffect` for search results.
**Why it's wrong:** Search engines may not execute JS, listing content won't be indexed.
**Do this instead:** Use Server Components with `fetch()` or direct Prisma calls. The data flows into the HTML response automatically.

### Anti-Pattern 3: Storing Images in Database

**What people do:** Storing image blobs in PostgreSQL or base64 in JSON.
**Why it's wrong:** Bloats database, slows queries, no CDN caching.
**Do this instead:** Store images in object storage (R2, S3). Store the URL/key in PostgreSQL. Serve via CDN.

### Anti-Pattern 4: No Search Index Strategy

**What people do:** Using `LIKE %query%` for search.
**Why it's wrong:** Slow on large datasets, no ranking, can't handle typos.
**Do this instead:** Use PostgreSQL full-text search with `tsvector` + GIN index, or pg_textsearch for BM25 ranking.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| PetFBI | Widget embed + API polling | Free, open database. Widget provides pre-built UI. API allows custom aggregation. |
| Petco Love Lost | REST API | Shelter-focused, good for found pet matching. OAuth2 authentication. |
| Petfinder | OAuth2 API | Primarily adoption-focused, not lost pets. May supplement with shelter data. |
| Cloudflare R2 | S3-compatible | Direct uploads via presigned URLs. No egress fees. |
| Geocoding API | Route Handler proxy | Nominatim (free), Mapbox, or Google. Cache results. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Client ↔ Server | Next.js RSC + Server Actions | No REST needed for reads; use Server Components. |
| API Routes ↔ Services | Direct function calls | Services are server-only modules. |
| Services ↔ Database | Prisma ORM | Type-safe, connection pooling via PgBouncer. |
| Upload Flow | Presigned URL pattern | Server generates URL, client uploads direct to R2. |

## Build Order Implications

### Phase 1: Foundation
- Next.js project setup with App Router
- PostgreSQL schema + Prisma setup
- Basic listing CRUD (without search)
- Single listing detail page (SSR)

### Phase 2: Search & Discovery
- PostgreSQL full-text search setup (pg_textsearch)
- Geo-search with PostGIS or earthdistance
- Search results page
- Filter UI components

### Phase 3: External Aggregation
- PetFBI widget integration
- API proxy for PetFBI data
- Data normalization layer
- Caching strategy

### Phase 4: User Features
- Report lost dog form (Server Actions)
- Report found dog form
- User dashboard
- Image upload (R2 + presigned URLs)

### Phase 5: Polish & Scale
- PWA features (service worker, offline)
- Performance optimization
- Mobile-first refinements
- Additional external APIs

---

## Sources

- [Pet FBI Widget Documentation](https://petfbi.org/info-for-shelters/pet-fbi-org-report-widget/) — Official integration docs
- [Next.js App Router](https://nextjs.org/docs/app) — Official documentation on Server Components and rendering strategies
- [PostgreSQL Full-Text Search](https://www.postgresql.org/docs/current/textsearch.html) — Official docs
- [pg_textsearch BM25](https://github.com/timescale/pg_textsearch) — Production-ready BM25 ranking extension
- [PostGIS Geospatial Search](https://neon.tech/guides/geospatial-search) — Modern geospatial query patterns
- [Cloudflare R2 Presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/) — Official docs
- [Next.js 2026 Data Fetching](https://thelinuxcode.com/nextjs-data-fetching-in-2026-a-practical-guide-to-server-components-caching-and-real-world-tradeoffs/) — Current best practices

---

*Architecture research for: Lost Dog Finder*
*Researched: 2026-04-14*
