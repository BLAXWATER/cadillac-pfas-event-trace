export const ACTIVITY_WINDOW_MS = 15 * 24 * 60 * 60 * 1000;
export const BLOCK_ACTIVITY_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
// User reset: only uploads/updates from October 20, 2026 in America/New_York
// qualify. Keep the underlying activity history unchanged.
export const ACTIVITY_START_MS = Date.parse("2026-10-20T00:00:00-04:00");

// The immutable Git revision and PDF page fragment do not change a source's identity.
export function activitySourceKey(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url, "https://catalog.invalid");
    let path = decodeURIComponent(parsed.pathname);
    if (["github.com", "raw.githubusercontent.com"].includes(parsed.hostname)) {
      const match = path.match(/^\/(?:BLAXWATER|cazey43)\/cadillac-pfas-event-trace\/(?:blob\/)?[^/]+\/public(\/.*)$/i);
      return match ? match[1] : parsed.origin + path;
    }
    return parsed.hostname === "catalog.invalid" || parsed.hostname === "cadillac-pfas-event-trace.icons-7120.chatgpt.site"
      ? path : parsed.origin + path;
  } catch { return ""; }
}

export function recordActivity(entry, now, windowMs = ACTIVITY_WINDOW_MS) {
  if (!entry || !Number.isFinite(now)) return null;
  const added = Date.parse(entry.addedAt ?? "");
  const updated = Date.parse(entry.updatedAt ?? "");
  const changed = Number.isFinite(updated) && (!Number.isFinite(added) || updated > added);
  const at = changed ? updated : added;
  if (!Number.isFinite(at) || at < ACTIVITY_START_MS || at > now || now >= at + windowMs) return null;
  return { label: changed ? "UPDATED" : "NEW", at, expiresAt: at + windowMs };
}

export function newestSourceActivity(urls, records, now, windowMs = ACTIVITY_WINDOW_MS) {
  return urls.map((url) => recordActivity(records[activitySourceKey(url)], now, windowMs))
    .filter(Boolean).sort((a, b) => b.at - a.at || (a.label === "UPDATED" ? -1 : 1))[0] ?? null;
}
