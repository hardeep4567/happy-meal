import { configureStore } from "@reduxjs/toolkit";
import recipeReducer from "./slices/recipeSlice";
import favoriteReducer from "./slices/favoriteSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      recipes: recipeReducer,
      favorites: favoriteReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ serializableCheck: false }),
    devTools: process.env.NODE_ENV !== "production",
  });
