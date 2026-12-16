import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as recipeService from "@/services/recipeService";

/* ------------------------------------------------------------------ */
/* Thunks — all API traffic lives here, components never call axios     */
/* ------------------------------------------------------------------ */

export const fetchHomeFeed = createAsyncThunk(
  "recipes/fetchHomeFeed",
  async () => {
    const [categories, featured, latest] = await Promise.all([
      recipeService.getCategories(),
      recipeService.searchRecipes("chicken"),
      recipeService.searchByLetter("a"),
    ]);
    return { categories, featured, latest };
  }
);

export const fetchCategories = createAsyncThunk("recipes/fetchCategories", () =>
  recipeService.getCategories()
);

export const fetchRecipes = createAsyncThunk(
  "recipes/fetchRecipes",
  ({ query = "", category = "", area = "" }) =>
    recipeService.exploreRecipes({ query, category, area })
);

export const fetchRecipeById = createAsyncThunk("recipes/fetchRecipeById", (id) =>
  recipeService.getRecipeById(id)
);

export const fetchRandomRecipe = createAsyncThunk("recipes/fetchRandomRecipe", () =>
  recipeService.getRandomRecipe()
);

export const fetchRelatedRecipes = createAsyncThunk(
  "recipes/fetchRelatedRecipes",
  (category) => recipeService.filterByCategory(category)
);

/* ------------------------------------------------------------------ */
/* Slice                                                               */
/* ------------------------------------------------------------------ */

const initialState = {
  categories: [],
  categoriesStatus: "idle",
  categoriesError: null,
  home: { featured: [], latest: [], status: "idle", error: null },
  search: {
    results: [],
    status: "idle",
    error: null,
    query: "",
    category: "",
    area: "",
  },
  detail: { meal: null, status: "idle", error: null },
  related: { items: [], status: "idle", error: null },
  random: { meal: null, status: "idle", error: null },
};

const pending = (state) => ({ ...state, status: "loading", error: null });
const rejected = (state, action) => ({
  ...state,
  status: "failed",
  error: action.error?.message || "Unable to load recipes right now.",
});

const recipeSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.search.query = action.payload;
    },
    setCategory(state, action) {
      state.search.category = action.payload;
    },
    setArea(state, action) {
      state.search.area = action.payload;
    },
    clearRandomRecipe(state) {
      state.random = initialState.random;
    },
    resetDetail(state) {
      state.detail = initialState.detail;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeFeed.pending, (state) => {
        state.home = pending(state.home);
        state.categoriesStatus = "loading";
        state.categoriesError = null;
      })
      .addCase(fetchHomeFeed.fulfilled, (state, action) => {
        state.home = {
          featured: action.payload.featured.slice(0, 5),
          latest: action.payload.latest.slice(0, 8),
          status: "succeeded",
          error: null,
        };
        state.categories = action.payload.categories;
        state.categoriesStatus = "succeeded";
        state.categoriesError = null;
      })
      .addCase(fetchHomeFeed.rejected, (state, action) => {
        state.home = rejected(state.home, action);
        state.categoriesStatus = "failed";
        state.categoriesError = action.error?.message || "Unable to load categories.";
      })

      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = "loading";
        state.categoriesError = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.categoriesStatus = "succeeded";
        state.categoriesError = null;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = "failed";
        state.categoriesError = action.error?.message || "Unable to load categories.";
      })

      .addCase(fetchRecipes.pending, (state, action) => {
        state.search = {
          ...pending(state.search),
          results: [],
          query: action.meta.arg?.query ?? "",
          category: action.meta.arg?.category ?? "",
          area: action.meta.arg?.area ?? "",
        };
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.search.results = action.payload;
        state.search.status = "succeeded";
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.search = rejected(state.search, action);
        state.search.results = [];
      })

      .addCase(fetchRecipeById.pending, (state) => {
        state.detail = pending(state.detail);
        state.related = initialState.related;
      })
      .addCase(fetchRecipeById.fulfilled, (state, action) => {
        state.detail = {
          meal: action.payload,
          status: action.payload ? "succeeded" : "failed",
          error: action.payload ? null : "We couldn't find that recipe.",
        };
      })
      .addCase(fetchRecipeById.rejected, (state, action) => {
        state.detail = rejected(state.detail, action);
      })

      .addCase(fetchRelatedRecipes.pending, (state) => {
        state.related = { items: [], status: "loading", error: null };
      })
      .addCase(fetchRelatedRecipes.fulfilled, (state, action) => {
        state.related = { items: action.payload.slice(0, 4), status: "succeeded", error: null };
      })
      .addCase(fetchRelatedRecipes.rejected, (state, action) => {
        state.related = {
          items: [],
          status: "failed",
          error: action.error?.message || "Unable to load related recipes.",
        };
      })

      .addCase(fetchRandomRecipe.pending, (state) => {
        state.random = pending(state.random);
      })
      .addCase(fetchRandomRecipe.fulfilled, (state, action) => {
        state.random = {
          meal: action.payload,
          status: action.payload ? "succeeded" : "failed",
          error: action.payload ? null : "No recipe came back — try again.",
        };
      })
      .addCase(fetchRandomRecipe.rejected, (state, action) => {
        state.random = rejected(state.random, action);
      });
  },
});

export const {
  setSearchQuery,
  setCategory,
  setArea,
  clearRandomRecipe,
  resetDetail,
} = recipeSlice.actions;

export const selectCategories = (state) => state.recipes.categories;
export const selectCategoriesStatus = (state) => ({
  status: state.recipes.categoriesStatus,
  error: state.recipes.categoriesError,
});
export const selectHome = (state) => state.recipes.home;
export const selectSearch = (state) => state.recipes.search;
export const selectDetail = (state) => state.recipes.detail;
export const selectRelated = (state) => state.recipes.related;
export const selectRandom = (state) => state.recipes.random;

export default recipeSlice.reducer;
