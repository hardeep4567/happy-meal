"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronRight,
  Clock,
  Globe2,
  MonitorPlay,
  ChefHat,
  Loader2,
} from "lucide-react";
import {
  fetchRecipeById,
  fetchRelatedRecipes,
  selectDetail,
  selectRelated,
  resetDetail,
} from "@/redux/slices/recipeSlice";
import FavoriteButton from "./FavoriteButton";
import RecipeGrid from "./RecipeGrid";
import { SkeletonGrid } from "./SkeletonCard";
import { EmptyState, ErrorState } from "./States";
import YouTubePlayer from "./YouTubePlayer";
import { getIngredients, splitInstructions, extractTags } from "@/utils/recipe";

export default function RecipeDetail({ id }) {
  const dispatch = useDispatch();
  const detail = useSelector(selectDetail);
  const related = useSelector(selectRelated);
  const meal = detail.meal;

  useEffect(() => {
    if (id) dispatch(fetchRecipeById(id));
    return () => dispatch(resetDetail());
  }, [dispatch, id]);

  useEffect(() => {
    if (meal?.strCategory) dispatch(fetchRelatedRecipes(meal.strCategory));
  }, [dispatch, meal?.strCategory]);

  if (detail.status === "loading" || detail.status === "idle") {
    return (
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-24 pt-10 sm:px-8">
        <div className="shimmer h-[46vh] w-full rounded-[1.75rem]" />
        <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <div className="shimmer h-3 w-24 rounded-full" />
                <div className="shimmer h-4 w-full rounded-full" />
                <div className="shimmer h-4 w-4/5 rounded-full" />
              </div>
            ))}
          </div>
          <div className="shimmer h-[380px] rounded-[1.5rem]" />
        </div>
      </div>
    );
  }

  if (detail.status === "failed" || !meal) {
    return (
      <div className="mx-auto w-full max-w-[820px] px-5 py-24 sm:px-8">
        <ErrorState
          message={detail.error}
          onRetry={() => dispatch(fetchRecipeById(id))}
        />
        <div className="mt-8 text-center">
          <Link
            href="/recipes"
            className="link-underline text-[0.875rem] uppercase tracking-[0.16em] text-taupe"
          >
            Back to all recipes
          </Link>
        </div>
      </div>
    );
  }

  const ingredients = getIngredients(meal);
  const steps = splitInstructions(meal.strInstructions);
  const tags = extractTags(meal);
  const region = meal.strArea || meal.strCountry || "World";
  const relatedMeals = related.items.filter((item) => item.idMeal !== meal.idMeal);

  return (
    <article>
      {/* ---------------- hero ---------------- */}
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {meal.strMealThumb && (
            <Image
              src={meal.strMealThumb}
              alt={meal.strMeal}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="scrim absolute inset-0" />
        </div>

        <div>
          <div className="mx-auto flex min-h-[58vh] w-full max-w-[1320px] flex-col justify-end px-5 pb-12 pt-28 sm:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.75rem] uppercase tracking-[0.16em] text-white/70">
              <Link href="/" className="hover:text-white">Home</Link>
              <ChevronRight size={13} />
              <Link href="/recipes" className="hover:text-white">Explore</Link>
              <ChevronRight size={13} />
              <span className="text-white">{meal.strCategory}</span>
            </nav>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="display-title mt-4 max-w-[18ch] text-[clamp(2.4rem,5.6vw,4.75rem)] text-white"
            >
              {meal.strMeal}
            </motion.h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-white/85">
              <span className="inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.14em]">
                <ChefHat size={16} className="text-coral" /> {meal.strCategory}
              </span>
              <span className="inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.14em]">
                <Globe2 size={16} className="text-coral" /> {region} cuisine
              </span>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/30 px-3 py-1 text-[0.6875rem] uppercase tracking-[0.14em]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ---------------- body ---------------- */}
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-10 pt-12 sm:px-8">
        <div className="flex flex-col gap-8 border-b border-rule pb-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <FavoriteButton meal={meal} variant="wide" label="Add to favourites" />
            {meal.strYoutube && (
              <a
                href="#video-tutorial"
                className="focus-ring inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-coral hover:text-coral-dark"
              >
                <MonitorPlay size={18} className="text-coral" />
                Play tutorial here
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <span className="eyebrow text-[0.625rem]">
              Serves <span className="tabular text-ink">4</span> <span className="text-rule">·</span>{" "}
              est.
            </span>
            <span className="eyebrow inline-flex items-center gap-2 text-[0.625rem]">
              <Clock size={13} /> <span className="text-ink">35–50 min</span>{" "}
              <span className="text-rule">·</span> est.
            </span>
            <span className="eyebrow text-[0.625rem]">
              <span className="tabular text-ink">{ingredients.length}</span> ingredients
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          {/* method */}
          <section>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-coral" />
              <p className="eyebrow">Method</p>
            </div>
            <h2 className="display-title mt-4 text-[clamp(2rem,3.6vw,2.85rem)] text-ink">
              How to make it
            </h2>

            <ol className="mt-10 space-y-9">
              {steps.map((step, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
                  className="grid grid-cols-[52px_minmax(0,1fr)] gap-6 sm:grid-cols-[72px_minmax(0,1fr)]"
                >
                  <span className="font-display tabular text-[2.15rem] font-bold leading-none text-coral sm:text-[2.75rem]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="max-w-[62ch] text-[1.0625rem] leading-[1.8] text-ink-soft">
                    {step}
                  </p>
                </motion.li>
              ))}
            </ol>

            {meal.strSource && (
              <p className="mt-12 border-t border-rule pt-6 text-[0.875rem] text-taupe">
                Recipe adapted from{" "}
                <a
                  href={meal.strSource}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-coral-dark"
                >
                  the original source
                </a>
                .
              </p>
            )}
          </section>

          {/* ingredient ledger */}
          <aside className="lg:sticky lg:top-[96px] lg:self-start">
            <div className="rounded-[1.5rem] border border-rule bg-white/70 p-8">
              <p className="eyebrow">Ingredients</p>
              <h2 className="font-display mt-3 text-[1.65rem] font-semibold leading-tight text-ink">
                Everything you need
              </h2>
              <div className="mt-6 h-px w-full bg-rule" />

              <ul className="mt-2">
                {ingredients.map((item, index) => (
                  <li
                    key={item.index}
                    className="flex items-baseline border-b border-rule/60 py-3.5 text-[0.9375rem]"
                  >
                    <span className="tabular w-7 shrink-0 text-[0.75rem] text-taupe">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ink">{item.name}</span>
                    <span className="dotted-leader" />
                    <span className="tabular shrink-0 text-right text-[0.875rem] font-medium text-coral-dark">
                      {item.measure}
                    </span>
                  </li>
                ))}
              </ul>

              {meal.strYoutube && (
                <a
                  href="#video-tutorial"
                  className="focus-ring mt-8 flex items-center justify-between rounded-full bg-ink px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-coral"
                >
                  Play tutorial here
                  <MonitorPlay size={16} />
                </a>
              )}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-rule bg-coral-tint/45 p-7">
              <p className="eyebrow eyebrow-serif text-[0.9375rem] italic">Cook&apos;s note</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                Read the whole method before you start — mise en place first, heat second.
                Season as you go and taste before serving.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <YouTubePlayer url={meal.strYoutube} />

      {/* ---------------- related ---------------- */}
      <section className="mt-8 border-t border-rule bg-paper-2/60 py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow-serif text-[1.0625rem] italic">Cook next</p>
              <h2 className="display-title mt-2 text-[clamp(2rem,3.8vw,3rem)] text-ink">
                More from {meal.strCategory}
              </h2>
            </div>
            <Link
              href={`/recipes?category=${encodeURIComponent(meal.strCategory)}`}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ink transition-colors duration-300 hover:border-coral hover:text-coral-dark"
            >
              See the category <ChevronRight size={15} />
            </Link>
          </div>

          <div className="mt-12">
            {related.status === "loading" ? (
              <div className="flex items-center gap-3 text-taupe">
                <Loader2 size={18} className="animate-spin" />
                <span className="text-[0.875rem] uppercase tracking-[0.16em]">
                  Finding related recipes
                </span>
              </div>
            ) : related.status === "failed" ? (
              <ErrorState
                message={related.error}
                onRetry={() => dispatch(fetchRelatedRecipes(meal.strCategory))}
              />
            ) : relatedMeals.length ? (
              <RecipeGrid
                meals={relatedMeals}
                columns={4}
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            ) : (
              <EmptyState title="No related recipes found" />
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
