"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, Heart } from "lucide-react";
import {
  selectFavorites,
  removeFavorite,
  clearFavorites,
} from "@/redux/slices/favoriteSlice";
import RecipeCard from "./RecipeCard";
import { EmptyState } from "./States";
import { pluralize } from "@/utils/recipe";

export default function FavoritesList() {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  return (
    <div className="mx-auto w-full max-w-[1320px] px-5 pb-24 pt-12 sm:px-8">
      <header className="border-b border-rule pb-10">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-coral" />
          <p className="eyebrow">Your collection</p>
        </div>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display-title max-w-[14ch] text-[clamp(2.65rem,6vw,5rem)] text-ink">
            Saved favourites.
          </h1>
          <div className="flex flex-wrap items-center gap-5">
            <p className="max-w-[36ch] text-[1.0625rem] leading-relaxed text-taupe">
              Everything you&apos;ve saved lives here — kept in your browser so it survives
              refreshes, restarts and new tabs.
            </p>
            {favorites.length > 0 && (
              <button
                type="button"
                onClick={() => dispatch(clearFavorites())}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-rule px-5 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors duration-300 hover:border-coral hover:text-coral-dark"
              >
                <Trash2 size={14} /> Clear all
              </button>
            )}
          </div>
        </div>

        <p className="eyebrow mt-8 flex items-center gap-2 text-[0.625rem]">
          <Heart size={13} className="text-coral" fill="currentColor" />
          <span className="tabular text-ink">{favorites.length}</span>
          {pluralize(favorites.length, "recipe")} saved
        </p>
      </header>

      <div className="mt-12">
        {favorites.length === 0 ? (
          <EmptyState
            title="Your cookbook is empty"
            description="Nothing saved yet. Browse the index and tap the heart on any recipe you'd like to keep — they'll all be waiting here."
            actionLabel="Explore recipes"
            actionHref="/recipes"
          />
        ) : (
          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {favorites.map((meal, index) => (
                <motion.div
                  key={meal.idMeal}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                >
                  <RecipeCard
                    meal={meal}
                    index={index}
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <button
                    type="button"
                    onClick={() => dispatch(removeFavorite(meal.idMeal))}
                    className="focus-ring mt-3 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-taupe transition-colors duration-200 hover:text-coral-dark"
                  >
                    <Trash2 size={13} /> Remove from favourites
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {favorites.length > 0 && (
        <div className="mt-16 flex flex-col items-start gap-4 rounded-[1.5rem] border border-rule bg-coral-tint/45 px-8 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display max-w-[52ch] text-[1.35rem] leading-snug text-ink">
            Looking for something new? The index has over a thousand more dishes waiting.
          </p>
          <Link
            href="/recipes"
            className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-coral"
          >
            Browse the index
          </Link>
        </div>
      )}
    </div>
  );
}
