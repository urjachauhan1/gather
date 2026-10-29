// A stand-in origin for resolving relative paths when the real one isn't needed.
const INTERNAL_ORIGIN = "https://gather.internal";

// Sending someone back to these after logging in would loop.
const AUTH_PATHS = new Set(["/login", "/signup"]);

type SafeNextPathOptions = {
  /** The site's own origin. Absolute URLs are allowed only if they match it. */
  origin?: string;
  fallback?: string;
};

/**
 * Turns an untrusted "?next=" value into a path on this site, or the fallback.
 *
 * Without this check, "/login?next=https://evil.example" would send people to
 * another site right after they log in (an "open redirect"). Rejected:
 * other origins ("https://…", protocol-relative "//…"), "javascript:" URLs,
 * backslashes and control characters (browsers treat "/\evil.example" as
 * "//evil.example"), relative paths that don't start with "/", and the auth
 * pages themselves.
 */
export function safeNextPath(
  raw: unknown,
  { origin, fallback = "/dashboard" }: SafeNextPathOptions = {},
): string {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > 2048) return fallback;
  if (/[\u0000-\u001f\u007f\\]/.test(raw)) return fallback;

  const base = origin ?? INTERNAL_ORIGIN;
  const isRelative = raw.startsWith("/") && !raw.startsWith("//");
  const isSameOriginAbsolute = origin !== undefined && raw.startsWith(`${origin}/`);
  if (!isRelative && !isSameOriginAbsolute) return fallback;

  let url: URL;
  try {
    url = new URL(raw, base);
  } catch {
    return fallback;
  }
  if (url.origin !== new URL(base).origin) return fallback;
  if (AUTH_PATHS.has(url.pathname)) return fallback;

  return `${url.pathname}${url.search}${url.hash}`;
}
