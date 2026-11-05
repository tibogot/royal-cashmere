const STORAGE_KEY = "rc-recently-viewed";
const MAX_ITEMS = 4;

/**
 * Kept in sessionStorage, so the list is gone when the tab closes. The
 * visitor never asked for it to be remembered, and Belgian law (art. 10/2 of
 * the Act of 30 July 2018) only exempts storage strictly needed for a service
 * they requested; a list that lasts one visit stays within that.
 */
function storage() {
  // Lists saved before the switch lived in localStorage; drop them.
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {}
  return window.sessionStorage;
}

export function getRecentlyViewedHandles(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = storage().getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function addRecentlyViewed(handle: string) {
  if (typeof window === "undefined" || !handle) return;

  const next = [
    handle,
    ...getRecentlyViewedHandles().filter((item) => item !== handle),
  ].slice(0, MAX_ITEMS);

  try {
    storage().setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked (private mode, quota): the list just stays empty.
  }
}

export function getDisplayRecentlyViewedHandles(
  currentHandle: string,
  limit = MAX_ITEMS,
) {
  return getRecentlyViewedHandles()
    .filter((handle) => handle !== currentHandle)
    .slice(0, limit);
}
