"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Dices, ArrowRight, Loader2 } from "lucide-react";
import { fetchRandomRecipe, selectRandom } from "@/redux/slices/recipeSlice";

export default function RandomModule() {
  const dispatch = useDispatch();
  const random = useSelector(selectRandom);
  const meal = random.meal;
  const loading = random.status === "loading";

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-rule">
      <img
        src="/images/paper-band.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-paper/82" />

      <div className="relative grid gap-10 px-7 py-14 sm:px-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-16">
        <div>
          <p className="eyebrow eyebrow-serif text-[1.0625rem] italic">
            The indecision module
          </p>
          <h2 className="display-title mt-3 text-[clamp(2.35rem,5vw,4.15rem)] text-ink">
            Not sure what
            <br />
            to cook tonight?
          </h2>
          <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-soft">
            Pull one recipe at random straight from the database — full ingredients,
            method and tutorial included. Keep pulling until something makes you hungry.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => dispatch(fetchRandomRecipe())}
              disabled={loading}
              className="focus-ring inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.15em] text-paper transition-colors duration-300 hover:bg-coral disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Dices size={18} />
              )}
              {loading ? "Rolling…" : "Deal me a recipe"}
            </button>

            <AnimatePresence>
              {meal && !loading && (
                <motion.div
                  key={meal.idMeal}
                  initial={{ opacity: 0, y: 12, rotateX: -12 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="origin-bottom"
                >
                  <Link
                    href={`/recipe/${meal.idMeal}`}
                    className="focus-ring group inline-flex items-center gap-3 rounded-full border border-ink/12 bg-white/85 py-2 pl-2 pr-6 backdrop-blur transition-colors duration-300 hover:border-coral"
                  >
                    <span className="relative h-11 w-11 overflow-hidden rounded-full bg-paper-2">
                      {meal.strMealThumb && (
                        <Image
                          src={meal.strMealThumb}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      )}
                    </span>
                    <span className="text-left">
                      <span className="eyebrow block text-[0.5625rem] text-coral-dark">
                        Your roll
                      </span>
                      <span className="font-display block text-[0.9375rem] font-semibold text-ink">
                        {meal.strMeal}
                      </span>
                    </span>
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {random.error && (
            <p className="mt-5 text-[0.875rem] text-coral-dark">{random.error}</p>
          )}
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-rule bg-paper-2">
            {meal?.strMealThumb ? (
              <motion.div
                key={meal.idMeal}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-8 text-center">
                <div className="h-px w-16 bg-coral" />
                <p className="font-display text-[1.25rem] italic text-taupe">
                  Your recipe will land here.
                </p>
              </div>
            )}
          </div>
          {meal && (
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.75rem] uppercase tracking-[0.14em] text-taupe">
              <span>{meal.strCategory}</span>
              <span className="text-rule">/</span>
              <span>{meal.strArea || meal.strCountry || "World"}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
