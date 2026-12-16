"use client";

import { useDispatch, useSelector } from "react-redux";
import {
  fetchHomeFeed,
  fetchCategories,
  selectHome,
  selectCategories,
  selectCategoriesStatus,
} from "@/redux/slices/recipeSlice";
import CategoryBand from "./CategoryBand";
import FeaturedSpread, { RegionStrip } from "./FeaturedSpread";
import RandomModule from "./RandomModule";
import SectionHeading from "@/components/common/SectionHeading";
import RecipeGrid from "@/components/recipes/RecipeGrid";
import { SkeletonGrid } from "@/components/recipes/SkeletonCard";
import { EmptyState, ErrorState } from "@/components/recipes/States";

export default function HomeFeed() {
  const dispatch = useDispatch();
  const home = useSelector(selectHome);
  const categories = useSelector(selectCategories);
  const categoriesState = useSelector(selectCategoriesStatus);

  return (
    <>
      {/* categories band */}
      <section className="border-b border-rule bg-paper-2/70 py-16">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Start here"
            title="Browse by category"
            description="From slow braises to quick sides — pick a shelf and see what's on it."
          />
          <div className="mt-10">
            {categoriesState.status === "loading" || categoriesState.status === "idle" ? (
              <div className="flex gap-7 overflow-hidden">
                {Array.from({ length: 7 }).map((_, index) => (
                  <div key={index} className="flex w-[168px] shrink-0 flex-col items-center gap-4">
                    <div className="shimmer h-[132px] w-[132px] rounded-full" />
                    <div className="shimmer h-4 w-24 rounded-full" />
                  </div>
                ))}
              </div>
            ) : categoriesState.status === "failed" ? (
              <ErrorState
                message={categoriesState.error}
                onRetry={() => dispatch(fetchCategories())}
              />
            ) : categories.length ? (
              <CategoryBand categories={categories} />
            ) : (
              <EmptyState title="No categories available" />
            )}
          </div>
        </div>
      </section>

      {/* featured */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Featured this week"
            title="Five recipes worth the shopping trip"
            description="Tested favourites pulled from the index — one big idea and four supporting plates."
            action={
              <a
                href="/recipes"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ink transition-colors duration-300 hover:border-coral hover:text-coral-dark"
              >
                See all recipes
              </a>
            }
          />

          <div className="mt-12">
            {home.status === "loading" || home.status === "idle" ? (
              <SkeletonGrid count={5} />
            ) : home.status === "failed" ? (
              <ErrorState message={home.error} onRetry={() => dispatch(fetchHomeFeed())} />
            ) : home.featured.length ? (
              <>
                <FeaturedSpread meals={home.featured} />
                <div className="mt-12">
                  <RegionStrip meals={home.featured} />
                </div>
              </>
            ) : (
              <EmptyState
                title="No featured recipes right now"
                description="The recipe index did not return any featured dishes. Try again in a moment."
                actionLabel="Try again"
                onAction={() => dispatch(fetchHomeFeed())}
              />
            )}
          </div>
        </div>
      </section>

      {/* latest */}
      <section className="border-t border-rule bg-paper-2/60 py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Fresh from the index"
            title="A few from the A–Z index"
            description="Recipes beginning with A, pulled from TheMealDB’s alphabetical search."
          />
          <div className="mt-12">
            {home.status === "loading" || home.status === "idle" ? (
              <SkeletonGrid count={8} columns={4} />
            ) : home.status === "failed" ? null : home.latest.length ? (
              <RecipeGrid
                meals={home.latest}
                columns={4}
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            ) : (
              <EmptyState
                title="No recipes in this selection"
                description="The alphabetical recipe search returned no matches. Try exploring by name, category or cuisine."
                actionLabel="Explore recipes"
              />
            )}
          </div>
        </div>
      </section>

      {/* random */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <RandomModule />
        </div>
      </section>
    </>
  );
}
