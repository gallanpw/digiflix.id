/**
 * Guards against open-redirect: only allow same-origin relative paths
 * (e.g. "/admin/revenue"), never an absolute URL or protocol-relative
 * path (e.g. "https://evil.com", "//evil.com") that would send an
 * authenticated user off-site after login.
 */
export function safeRedirectPath(candidate: string | null | undefined, fallback: string): string {
  if (!candidate) return fallback;
  if (!candidate.startsWith("/") || candidate.startsWith("//")) return fallback;
  return candidate;
}
