import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "university-market",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-13",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      DB: bindings.d1({
  name: "university-market-db",
  id: "d6309084-0fa3-4d40-b5ae-e4a64ac6087d",
}),
      VINEXT_KV_CACHE: bindings.kv({
        id: "9d52ed87df954896ae5f9e25764890e3",
      }),
    },
  }),
});