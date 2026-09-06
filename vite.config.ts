// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
//
// Deploying to Vercel: the built-in nitro plugin above targets Cloudflare by
// default, which Vercel can't run — that mismatch is what produces a plain
// "404: NOT_FOUND" on a Vercel deployment. Adding the Nitro Vite plugin here
// with the "vercel" preset overrides the target without duplicating the
// plugin (Vite dedupes by plugin name), so this is safe alongside the
// config above. If Vercel's dashboard already shows "TanStack Start" as the
// detected Framework Preset, you likely don't need this override — but it's
// harmless to leave in either way.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      nitro({
        preset: "vercel",
      }),
    ],
  },
});
