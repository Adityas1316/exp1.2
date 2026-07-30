const STORAGE_KEY = "draft-manager-drafts";

/**
 * Thin wrapper around localStorage so nothing else in the app
 * touches the browser API directly. Swappable for a real backend
 * later without touching any component code.
 */
export function readDrafts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function writeDrafts(drafts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
  } catch {
    // localStorage can fail (private browsing, quota exceeded, etc.) —
    // fail silently, in-memory state still works for this session.
  }
}
