/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PUBLIC_POSTHOG_KEY: string;
  readonly VITE_PUBLIC_POSTHOG_HOST: string;
  /** Turnstile site key. Falls back to Cloudflare's test key when unset. */
  readonly VITE_PUBLIC_TURNSTILE_SITE_KEY?: string;
}

/** Year the site was built, injected by `define` in vite.config.ts. */
declare const __BUILD_YEAR__: number;

/**
 * Minimal shim for the Workers runtime module. `pnpm cf-typegen` generates
 * richer types; this keeps `tsc --noEmit` happy without that step.
 */
declare module 'cloudflare:workers' {
  export const env: Record<string, string | undefined>;
}
