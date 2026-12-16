export const FAVORITES_STORAGE_KEY = "mise.favorites.v1";

export function loadJSON(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — favourites simply won't persist */
  }
}

export function loadFavorites() {
  const stored = loadJSON(FAVORITES_STORAGE_KEY, []);
  return Array.isArray(stored) ? stored : [];
}

export function saveFavorites(favorites) {
  saveJSON(FAVORITES_STORAGE_KEY, favorites);
}
