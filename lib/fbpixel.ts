// Thin wrapper around window.fbq — client-safe, no server import, so it's
// fine to use from any "use client" component (landing pages, product
// pages, wherever a conversion event needs to fire). The base pixel script
// itself is only loaded on /lp/* (see app/lp/layout.tsx), so calling these
// helpers outside that tree is a silent no-op rather than an error.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackFbEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params);
}
