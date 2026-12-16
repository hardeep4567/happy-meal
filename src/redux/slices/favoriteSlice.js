import { createSlice } from "@reduxjs/toolkit";
import { loadFavorites, saveFavorites } from "@/utils/localStorage";
import { toFavoriteRecord } from "@/utils/recipe";

/**
 * Favourites live in the store and are mirrored into localStorage.
 * Hydration happens on the client via `hydrateFavorites` (see redux/provider.js)
 * so server rendering and the first client render always agree.
 */
const favoriteSlice = createSlice({
  name: "favorites",
  initialState: {
    items: [],
    hydrated: false,
  },
  reducers: {
    hydrateFavorites(state) {
      state.items = loadFavorites();
      state.hydrated = true;
    },
    addFavorite(state, action) {
      const record = toFavoriteRecord(action.payload);
      if (!record.idMeal) return;
      if (state.items.some((item) => item.idMeal === record.idMeal)) return;
      state.items = [record, ...state.items];
      saveFavorites(state.items);
    },
    removeFavorite(state, action) {
      const id = action.payload;
      state.items = state.items.filter((item) => item.idMeal !== id);
      saveFavorites(state.items);
    },
    toggleFavorite(state, action) {
      const record = toFavoriteRecord(action.payload);
      if (!record.idMeal) return;
      const exists = state.items.some((item) => item.idMeal === record.idMeal);
      state.items = exists
        ? state.items.filter((item) => item.idMeal !== record.idMeal)
        : [record, ...state.items];
      saveFavorites(state.items);
    },
    clearFavorites(state) {
      state.items = [];
      saveFavorites(state.items);
    },
  },
});

export const {
  hydrateFavorites,
  addFavorite,
  removeFavorite,
  toggleFavorite,
  clearFavorites,
} = favoriteSlice.actions;

export const selectFavorites = (state) => state.favorites.items;
export const selectFavoriteIds = (state) =>
  state.favorites.items.map((item) => item.idMeal);
export const selectIsFavorite = (id) => (state) =>
  state.favorites.items.some((item) => item.idMeal === id);

export default favoriteSlice.reducer;
