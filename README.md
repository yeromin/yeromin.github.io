# Warsaw projects

The GitHub Pages homepage links to the [Warsaw sunset tracker](https://yeromin.github.io/warsaw-sunset/) and the [Mikrowyprawy z Warszawy trip guide](https://yeromin.github.io/mikrowyprawy/).

The trip guide is a static index of places and posts from [@mikrowyprawy_z_warszawy](https://www.instagram.com/mikrowyprawy_z_warszawy/) and [@amazingpolandtrip](https://www.instagram.com/amazingpolandtrip/). The Amazing Poland Trip filter includes every place linked to that profile, including entries where visitor access still needs checking. Edit `mikrowyprawy/data/catalog.json` to maintain place descriptions, access checks, Google Maps links, and post associations. Place IDs are stable. Suggested ages describe likely interest. Verified access reflects the linked source and check date.

Post IDs are stable across both sources. Keep the pinned post first and insert new posts below it, newest first. Use the same order for each place's post references. The catalog records the Amazing Poland Trip handle on its posts and flags any itinerary whose remaining stops still need identification. Older source entries use the original profile.

English, Polish and Ukrainian are available on the homepage, in the trip guide and in the post index. The language choice is saved in the visitor's browser. Edit interface strings in `assets/i18n.ts`, catalog labels in `mikrowyprawy/catalog.ts` and `mikrowyprawy/data/labels.pl.json`, and translated descriptions and access notes in `mikrowyprawy/data/catalog.{pl,uk}.json`. Keep official place names and source links in `catalog.json`. Polish catalog copy used machine-assisted translation with manual review of selected entries.

The trip guide calculates straight-line distances from Warsaw centre or a starting point saved locally in the visitor's browser. Visitors can enter a city name, paste coordinates, or use their current location. The distance filter includes area estimates by default. Directions open a Google Maps route from the selected starting point. The catalog has no sourced drive times or visit durations, so details identify each as unavailable. Choose **Place pins** to limit results to a mapped venue, address, or access point.

Each destination has a two-letter country code. **Poland only** selects `PL` destinations and works with the distance, access, and activity filters. Polish pins were checked against the national boundary. International coastal pins outside Eurostat's simplified outlines were checked against the named places and local sources. [Poland's National Register of Boundaries](https://www.geoportal.gov.pl/en/data/national-register-of-boundaries/) · [Eurostat country boundaries](https://gisco-services.ec.europa.eu/distribution/v2/countries/)

City lookup uses `mikrowyprawy/data/cities.json`, with rows of `[name, country code, area, latitude, longitude, optional aliases]`. The Polish city centres come from [Geoportal's national register of geographical names](https://www.geoportal.gov.pl/en/data/national-register-of-geographical-names/). International city centres come from the [GeoNames `cities15000`, `admin1CodesASCII`, and `admin2Codes` downloads](https://www.geonames.org/export/dump/) under [CC BY](https://www.geonames.org/export/).

Additional locations live in `mikrowyprawy/data/place-pins.json`, keyed by place ID. `place` points identify a destination or access point. `area` points represent a named street, neighbourhood, town, or route. Sources are linked in the place details.

Coordinate sources include [the profile authors' map](https://mikrowyprawyzwarszawy.pl/mapa/), [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/), [Overture Maps Places](https://docs.overturemaps.org/attribution/), and [Geoportal](https://www.geoportal.gov.pl/en/data/national-register-of-geographical-names/).

Place photos are stored in `mikrowyprawy/images/places/`. The `mikrowyprawy/data/place-photos.json` index links each photo to a place ID and records the original file, author, and license shown in Details. Activity illustrations serve as the fallback.

## Develop and publish

Use Node.js 24 and run `npm ci`. Start the Vite development server with `npm run dev`. Run `npm test` for catalog and filter tests, `npm run build` for strict type checking and the production build, and the following for browser tests against that build.

```sh
npx playwright install chromium
npm run test:browser
```

The build produces a static site in `dist/` with the homepage at `/`, the guide at `/mikrowyprawy/`, and the post index at `/mikrowyprawy/posts/`. To preview it manually, run `npm run preview`. The built site serves OFL-licensed Literata and Source Sans 3 locally. License texts are included in `dist/assets/licenses/`.

The first release of this build needs **Settings → Pages → Build and deployment → Source → GitHub Actions**. Coordinate that change with merging the PR, then check the workflow deployment and smoke-test all three URLs. If the merge ran before the source was switched, rerun **Build and verify GitHub Pages** on `main`. Pull requests build and test an artifact. Deployment runs only on `main`. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Trip guide roadmap

The published guide currently reads versioned JSON on GitHub Pages. The milestones below apply to the trip guide and its shared homepage code. A checked box means the change has shipped.

### 1. Improve the existing guide

Implementation and test results are tracked in [PR #15](https://github.com/yeromin/yeromin.github.io/pull/15).

- [ ] Fix Park Gródek in Jaworzno (`APT-AEBB710487`), its country and region. An invalid country in a future import must be reported during validation, and an individual record must still open in the browser. Reconcile the catalog changes in [PR #13](https://github.com/yeromin/yeromin.github.io/pull/13) against both existing Instagram sources.
- [ ] Add Polish across the homepage, places, post index, filters, details, access notes and catalog descriptions. Preserve English, Ukrainian, stable place IDs and the visitor’s saved language.
- [ ] Redesign the mobile experience around finding a day trip. Put the reason to visit, access status and directions in reach. Label straight-line distance explicitly and show journey time and time on site separately when sourced. Use licensed local typefaces with Polish and Ukrainian glyphs.
- [ ] Move all first-party browser JavaScript, including shared modules and inline entry points, to strict TypeScript and build the three existing entry points with Vite. Keep the published URLs, map links, source credits and local starting point working.
- [ ] Run type checking, Vitest catalog and filter tests, a production build, and Playwright journeys in CI. Cover country codes and place/post references, combined filters, language persistence, a place detail and a Google Maps link. Smoke-test the built homepage, guide and post archive at their published paths.

### 2. Serve one catalog over REST and MCP

- [ ] Add one Node.js LTS service in TypeScript with Fastify. Start with the checked-in JSON. Extract the existing search and distance rules into a shared catalog module. Expose `GET /api/v1/places` and `GET /api/v1/places/{id}` with an OpenAPI contract. Support language, age, activity, verified access, country, starting point, radius and pin precision. Return stable IDs, source links, verification dates and bounded, deterministic pagination.
- [ ] Mount the official TypeScript MCP SDK at `/mcp` over HTTPS using Streamable HTTP. Offer anonymous, read-only `search_places` and `get_place` tools using the same catalog queries. Cap result sizes and rate-limit public traffic. Publish the connection URL and a working example for compatible AI clients. Test that the website, REST and MCP agree for a family search within 100 km of Warsaw.
- [ ] When shared edits or account data need persistence, introduce PostgreSQL with Drizzle migrations. Import places, posts, their links, translations, coordinate precision and photo credits transactionally by stable ID. A repeat import must preserve relationships and create zero duplicates. Switch the catalog’s source of truth only after comparing counts and query results with the JSON snapshot.
- [ ] Add Better Auth with Google, then Facebook. Use database-backed sessions and keep the public catalog readable without signing in. Test callback, sign-out and private data isolation. If AI clients later access personal lists, add delegated MCP authorization with a separate read scope.

### 3. Host and observe the service

- [ ] Keep Pages for the static release. When the API is ready, deploy the built frontend and Fastify on an EU Linux VPS with Docker Compose. Use Caddy for HTTPS and route the public domain to the frontend, `/api` and `/mcp`. Back up PostgreSQL off-host and test a restore when it becomes the primary store.
- [ ] Instrument Fastify with Prometheus metrics for request rate, 5xx errors and p95 latency by route, plus MCP calls by tool. Expose a private scrape endpoint. Provision a Grafana dashboard and an independent external HTTPS check for the guide and catalog API. Verify the alert still arrives with the application VPS stopped.
- [ ] Measure browser pageviews, visits and estimated unique visitors with Umami. In Grafana, query its aggregate stats API for the selected time range with the Infinity data source and a read-only credential. Show API and MCP traffic separately. Verify that a direct MCP search increments tool usage without recording a website visit.

[Fastify](https://fastify.dev/docs/latest/Reference/TypeScript/) · [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) · [Better Auth for Fastify](https://better-auth.com/docs/integrations/fastify) · [Grafana](https://grafana.com/docs/grafana/latest/datasources/prometheus/) · [Umami stats](https://docs.umami.is/docs/api-reference/get-website-stats)
