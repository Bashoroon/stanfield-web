import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page on this site is prerendered at build time and nothing revalidates,
// so the incremental cache is read straight from Workers static assets
// (no R2 bucket or KV namespace to provision).
//
// The static-assets cache is read-only and logs an error on every write attempt;
// Next 16 also writes a per-route cache entry at request time. Those writes have
// nowhere to go, so they're dropped quietly instead of flooding the Worker logs.
const readOnlyStaticCache: Pick<typeof staticAssetsIncrementalCache, "name" | "get" | "set" | "delete"> = {
  name: staticAssetsIncrementalCache.name,
  get: (key, cacheType) => staticAssetsIncrementalCache.get(key, cacheType),
  set: async () => {},
  delete: async () => {},
};

export default defineCloudflareConfig({
  incrementalCache: readOnlyStaticCache,
  enableCacheInterception: true,
});
