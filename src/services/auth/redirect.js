const FALLBACK_PATH = "/home";
const AUTH_PATHS = new Set(["/login", "/register"]);
const PLACEHOLDER_ORIGIN = "http://medighar.local";

function toPathString(from) {
  if (typeof from === "string") return from;

  if (from && typeof from === "object" && typeof from.pathname === "string") {
    const search = typeof from.search === "string" ? from.search : "";
    const hash = typeof from.hash === "string" ? from.hash : "";
    return `${from.pathname}${search}${hash}`;
  }

  return null;
}

/**
 * Returns the internal path a guest originally asked for, or null when the
 * value is missing or unsafe. Only same-site paths are accepted: the value
 * is parsed against a placeholder origin, so protocol-relative or absolute
 * URLs (for example "//evil.com" or "/\\evil.com") are rejected. The auth
 * pages themselves are refused to avoid redirect loops.
 * @param {unknown} from A location object ({ pathname, search, hash }) or a path string.
 * @returns {string|null}
 */
export function getRequestedDestination(from) {
  const path = toPathString(from);

  if (!path || !path.startsWith("/")) return null;

  try {
    const url = new URL(path, PLACEHOLDER_ORIGIN);

    if (url.origin !== PLACEHOLDER_ORIGIN) return null;
    if (AUTH_PATHS.has(url.pathname)) return null;

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

/**
 * Same as getRequestedDestination, but falls back to /home.
 * @param {unknown} from
 * @returns {string}
 */
export function getSafeRedirectPath(from) {
  return getRequestedDestination(from) ?? FALLBACK_PATH;
}
