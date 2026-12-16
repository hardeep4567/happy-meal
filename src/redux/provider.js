"use client";

import { useState, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";
import { hydrateFavorites } from "./slices/favoriteSlice";

export default function ReduxProvider({ children }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    store.dispatch(hydrateFavorites());
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
