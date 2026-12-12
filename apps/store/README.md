# Storefront

The store uses Astro 7.4.5 for a static build. All product content is prerendered into HTML; the React product card renders at build time only, so the catalog ships no client-side React. It builds to static files for the configured Cloudflare Workers Static Assets deployment; it adds no backend or hosting service. Run root commands from the monorepo root:

```sh
pnpm run dev:store
pnpm run check:store
pnpm run build:store
```

## Catalog maintenance

Edit `src/catalog.ts`, the build-only source of truth for products and image processing. Shared types live in `src/catalog-model.ts`. Astro generates responsive WebP variants at build time. Products appear in array order. The page has no category filters or sorting; `category` is catalog metadata only.

- Mac app: `category: 'apps'`.
- Preset bank: `category: 'presets'`.
- A future sticker or other physical item: `category: 'goods'`. Add its photo with `media.kind: 'image'` and `treatment: 'photo'`.
- `status: 'listed'` requires a real external `destination` link; this status does not assert checkout availability.
- `status: 'placeholder'` displays the “Coming soon” tag and no link or purchase control. Keep its `summary` to two lines at desktop width, like the others.

The media union supports supplied images or temporary typographic preset covers. Keep artwork descriptive and use actual dimensions and alt text for images. For copy introducing new characters in Scilla headings, follow the root README's font-regeneration instructions.

Payment processing, shipping, checkout, product downloads, account management and licensing remain future decisions. Supporting a physical-goods category is catalog support only.

## Search and performance

The canonical URL is `https://store.misery.co/`. Static `robots.txt` and a sitemap support discovery. Structured data describes the catalog as `CollectionPage`/`ItemList`, without invented Product offers, prices or ratings. The Open Graph image uses actual Swivel artwork.

The decorative shader starts after page load and an idle opportunity. The store opts into `ignorePixelRatio: true` to reduce rendering work on high-DPR screens; the shared shader source and homepage default remain unchanged.

The build runs `scripts/verify-build.mjs` to validate static HTML content, metadata, assets, sitemap, 404 output, and font isolation. Before the pnpm migration, the Astro migration passed a clean dependency install, both app builds and Cloudflare dry runs. Category filters and sorting were removed on 2026-12-12; the earlier browser checks of those controls no longer apply. Local Wrangler checks confirmed a custom HTTP 404, revalidated HTML and immutable fingerprinted assets.

Deployment remains deferred. After deployment, verify the property in Google Search Console, submit the sitemap, and check real-network Core Web Vitals, missing-path HTTP status and asset cache headers. Static rendering makes content available immediately; it does not guarantee rankings or perfect performance scores.
