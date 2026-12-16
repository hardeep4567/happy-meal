"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Search, SlidersHorizontal, X, RotateCcw, MapPin } from "lucide-react";
import {
  fetchRecipes,
  fetchCategories,
  selectSearch,
  selectCategories,
} from "@/redux/slices/recipeSlice";
import useDebounce from "@/hooks/useDebounce";
import RecipeGrid from "./RecipeGrid";
import { SkeletonGrid } from "./SkeletonCard";
import { EmptyState, ErrorState } from "./States";

export const CUISINES = [
  "British",
  "Chinese",
  "Egyptian",
  "Filipino",
  "Greek",
  "Irish",
  "Italian",
  "Japanese",
  "Malaysian",
  "Mexican",
  "Moroccan",
  "Polish",
  "Portuguese",
  "Russian",
  "Spanish",
  "Thai",
  "Turkish",
  "Vietnamese",
];

export default function RecipesExplorer({ initialFilters = {} }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const search = useSelector(selectSearch);
  const categories = useSelector(selectCategories);

  const [query, setQuery] = useState(initialFilters.q || "");
  const [category, setCategory] = useState(initialFilters.category || "");
  const [area, setArea] = useState(initialFilters.area || "");

  const debouncedQuery = useDebounce(query, 450);

  useEffect(() => {
    if (!categories.length) dispatch(fetchCategories());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncUrl = useCallback(
    (next) => {
      const params = new URLSearchParams();
      if (next.query) params.set("q", next.query);
      if (next.category) params.set("category", next.category);
      if (next.area) params.set("area", next.area);
      const qs = params.toString();
      router.replace(`/recipes${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    const next = { query: debouncedQuery, category, area };
    dispatch(fetchRecipes(next));
    syncUrl(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, category, area]);

  const activeFilters = useMemo(() => {
    const items = [];
    if (category) items.push({ key: "category", label: category, clear: () => setCategory("") });
    if (area) items.push({ key: "area", label: area, clear: () => setArea("") });
    if (debouncedQuery) items.push({ key: "query", label: `“${debouncedQuery}”`, clear: () => setQuery("") });
    return items;
  }, [category, area, debouncedQuery]);

  const resetAll = () => {
    setQuery("");
    setCategory("");
    setArea("");
  };

  const isLoading = search.status === "loading" || search.status === "idle";
  const showEmpty = search.status === "succeeded" && search.results.length === 0;

  return (
    <div className="mx-auto w-full max-w-[1320px] px-5 pb-24 pt-12 sm:px-8">
      {/* page header */}
      <header className="border-b border-rule pb-10">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-coral" />
          <p className="eyebrow">The index</p>
        </div>
        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display-title max-w-[16ch] text-[clamp(2.65rem,6vw,5rem)] text-ink">
            Explore every recipe.
          </h1>
          <p className="max-w-[42ch] text-[1.0625rem] leading-relaxed text-taupe">
            Search by dish name, narrow by category, then pin it down by cuisine. Everything
            here comes live from TheMealDB — no filler, no made-up dishes.
          </p>
        </div>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-full border border-ink/12 bg-white/85 px-6 py-4 shadow-[0_18px_40px_-30px_rgba(34,26,20,0.7)] transition-colors duration-300 focus-within:border-coral">
            <Search size={19} className="shrink-0 text-taupe" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by dish name — try “teriyaki”, “bun”, “curry”"
              aria-label="Search recipes by name"
              className="w-full bg-transparent text-[1rem] text-ink placeholder:text-taupe/80"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="focus-ring rounded-full p-1 text-taupe hover:text-coral-dark"
              >
                <X size={17} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="eyebrow whitespace-nowrap text-[0.625rem]">
              {isLoading ? "Searching…" : `${search.results.length} recipes`}
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-rule px-5 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors duration-300 hover:border-coral hover:text-coral-dark"
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
        {/* sticky filter rail */}
        <aside className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-coral" />
            <p className="eyebrow">Refine</p>
          </div>

          <div className="mt-6">
            <p className="font-display text-[0.9375rem] font-semibold text-ink">Category</p>
            <div className="mt-3 max-h-[280px] overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => setCategory("")}
                className={`focus-ring flex w-full items-center justify-between border-b border-rule/70 py-2.5 text-left text-[0.875rem] transition-colors duration-200 ${
                  category === "" ? "text-coral-dark" : "text-ink-soft hover:text-coral-dark"
                }`}
              >
                <span>All categories</span>
                {category === "" && <span className="h-1.5 w-1.5 rounded-full bg-coral" />}
              </button>
              {categories.map((item) => (
                <button
                  key={item.idCategory}
                  type="button"
                  onClick={() => setCategory(item.strCategory)}
                  className={`focus-ring flex w-full items-center justify-between border-b border-rule/70 py-2.5 text-left text-[0.875rem] transition-colors duration-200 ${
                    category === item.strCategory
                      ? "text-coral-dark"
                      : "text-ink-soft hover:text-coral-dark"
                  }`}
                >
                  <span>{item.strCategory}</span>
                  {category === item.strCategory && (
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="font-display text-[0.9375rem] font-semibold text-ink">Cuisine</p>
            <div className="relative mt-3">
              <MapPin
                size={15}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-taupe"
              />
              <select
                value={area}
                onChange={(event) => setArea(event.target.value)}
                aria-label="Filter by cuisine"
                className="focus-ring w-full appearance-none rounded-full border border-rule bg-white/80 py-3 pl-10 pr-9 text-[0.875rem] text-ink"
              >
                <option value="">All cuisines</option>
                {CUISINES.map((cuisine) => (
                  <option key={cuisine} value={cuisine}>
                    {cuisine}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-taupe">
                ▾
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-rule bg-coral-tint/50 p-5">
            <p className="eyebrow text-[0.5625rem] text-coral-dark">Tip</p>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">
              Combine a category with a cuisine to cross-filter — for example{" "}
              <em className="font-display italic">Seafood</em> +{" "}
              <em className="font-display italic">Thai</em>.
            </p>
          </div>
        </aside>

        {/* results */}
        <section>
          {activeFilters.length > 0 && (
            <div className="mb-8 flex flex-wrap items-center gap-2.5">
              {activeFilters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={filter.clear}
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-coral/35 bg-coral-tint px-4 py-2 text-[0.75rem] font-medium text-coral-dark transition-colors duration-200 hover:bg-coral hover:text-white"
                >
                  {filter.label}
                  <X size={13} />
                </button>
              ))}
            </div>
          )}

          {isLoading ? (
            <SkeletonGrid count={9} />
          ) : search.status === "failed" ? (
            <ErrorState
              message={search.error}
              onRetry={() =>
                dispatch(fetchRecipes({ query: debouncedQuery, category, area }))
              }
            />
          ) : showEmpty ? (
            <EmptyState
              title="No recipes match those filters"
              description="Try removing a filter, or search for something more general like “chicken” or “soup”."
              actionLabel="Reset filters"
              onAction={resetAll}
            />
          ) : (
            <RecipeGrid
              meals={search.results}
              columns={3}
              sizes="(max-width: 640px) 100vw, (max-width: 1200px) 45vw, 30vw"
            />
          )}
        </section>
      </div>
    </div>
  );
}
