# Anime Cover Catalog API

Public, read-only REST API over the curated anime catalog. Built with
[Hono](https://hono.dev) + `@hono/zod-openapi`, deployed as Vercel Functions
alongside the Angular app.

## Endpoints (base: `/api/v1`)

| Method | Path              | Description                                   |
| ------ | ----------------- | --------------------------------------------- |
| GET    | `/api/v1`         | Discovery index (links to endpoints + docs)   |
| GET    | `/animes`         | Paginated, filterable, sortable list          |
| GET    | `/animes/random`  | One random anime (honors list filters + `fields`) |
| GET    | `/animes/{slug}`  | Single anime by slug (404 if missing)         |
| GET    | `/filters`        | Distinct genres, themes, demographics, types, years |
| GET    | `/openapi.json`   | OpenAPI 3.0 spec                               |
| GET    | `/docs`           | Swagger UI                                     |

A branded, human-friendly guide also lives in the app at `/docs`
(`src/app/pages/api-docs-page`), with the Swagger UI linked from there.

For LLMs/agents there is an [`llms.txt`](https://llmstxt.org) with the full
reference in one markdown file, served at the site root (`public/llms.txt`).
**When the API surface changes, update all three: this README, the `/docs`
page and `public/llms.txt`.**

### `GET /api/v1/animes` query params

`q` (search title/EN/JP, case- and accent-insensitive, max 100 chars) · `genre` · `theme` · `demographic` · `type`
(these four are case-insensitive and accept comma-separated values with OR semantics,
e.g. `genre=Romance,Comedy`; separate params combine with AND; values not present
in the catalog → 400 pointing at `/filters`) ·
`year` · `sort=title|year` · `order=asc|desc` · `page` (≥1) · `limit` (1–100, default 24) ·
`fields` (comma-separated subset of fields to return, e.g. `fields=slug,title,genres`;
unknown names → 400; also accepted on `/animes/{slug}`)

Response envelope:

```json
{
  "data": [ /* Anime[] */ ],
  "meta": { "page": 1, "limit": 24, "total": 254, "totalPages": 11 },
  "links": { "next": "…/api/v1/animes?page=2", "prev": null }
}
```

`links.next` / `links.prev` are absolute URLs that preserve the active query
params (`null` at the edges).

Image fields (`images.cover`, `images.alternatives[]`) are returned as absolute
URLs to the full-size originals. In production they are served from Cloudflare
R2 (set with the `IMAGES_BASE_URL` environment variable); without it they are
derived from the request host and served as static assets. Each one has an optimized thumbnail counterpart (`images.thumb`,
`images.alternativesThumbs[]`, same order): a 400 px wide WebP served from
`/assets/AnimeImages_thumbs/` — prefer those for lists and grids.

## Data

`api/_data/animes.json` is the **single canonical data source** for the whole
project: the API serves it and the Angular app consumes it through `/api/v1`.
Edit it directly to update the catalog; records must conform to
`api/_lib/schema.ts` (unique slugs, typed fields). `npm run api:smoke` checks
both before anything else.

Helper scripts live in `api/_scripts/` (the `_` prefix keeps Vercel from treating
them as functions).

## Local development (app + API)

The Angular dev server proxies `/api` to the local API (see `proxy.conf.json`):

```bash
npm run api:dev   # terminal 1 — API on http://localhost:8787
npm start         # terminal 2 — app on http://localhost:4200 (proxied /api)
```

## Verify

```bash
npm run typecheck:api    # type-checks api/ (tsx runs it without checking)
npm run api:smoke        # validates animes.json and every route's response against its schema
```

## Notes

- Responses are cached at the edge (`Cache-Control: public, s-maxage=86400,
  stale-while-revalidate=604800`) since data changes only on deploy. The one
  exception is `/animes/random` (`no-store`), so every request gets a fresh pick.
- Every 200 GET carries a deploy-scoped `ETag` (hash of the dataset and of
  `RESPONSE_SHAPE_VERSION` in `_lib/data.ts`, which is bumped when the response
  shape changes without a dataset change); clients
  revalidating with `If-None-Match` get `304 Not Modified` with an empty body.
- CORS is open (`*`) — this is a public API.
- Limits: `limit` is capped at 100 per page (default 24). A Vercel Firewall
  rule ("Rate limit API") allows 100 requests per minute per IP on paths that
  start with `/api`, in a fixed window; past that it answers `429`. The rule
  lives in the Vercel project settings, not in this repo.
- Routing: `vercel.json` rewrites `/api/(.*)` to the single `api/index.ts`
  function, which mounts the Hono app under `basePath('/api')`.
