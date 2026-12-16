"use client";

import { MotionConfig } from "framer-motion";
import ReduxProvider from "@/redux/provider";

/**
 * Client-side providers for the app shell:
 * - Redux store (recipes + favourites, favourites mirrored to localStorage)
 * - framer-motion config that respects the user's reduced-motion preference
 */
export default function ClientProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReduxProvider>{children}</ReduxProvider>
    </MotionConfig>
  );
}
