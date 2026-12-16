"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import FavoriteButton from "@/components/recipes/FavoriteButton";
import RecipeCard from "@/components/recipes/RecipeCard";

export default function FeaturedSpread({ meals = [] }) {
  if (meals.length < 2) return null;

  const [lead, ...rest] = meals;
  const supporting = rest.slice(0, 4);

  return (
    <div className="grid gap-7 lg:grid-cols-12">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="group relative lg:col-span-5"
      >
        <div className="absolute right-5 top-5 z-20">
          <FavoriteButton meal={lead} />
        </div>
        <Link
          href={`/recipe/${lead.idMeal}`}
          className="card-frame focus-ring relative block h-full min-h-[460px] overflow-hidden rounded-[1.85rem]"
        >
          <Image
            src={lead.strMealThumb}
            alt={lead.strMeal}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          <div className="scrim absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-8">
            <p className="eyebrow text-[0.625rem] text-white/75">
              Editor&apos;s pick · {lead.strCategory}
            </p>
            <h3 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.55rem)] font-bold leading-[1.05] text-white">
              {lead.strMeal}
            </h3>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 group-hover:bg-coral group-hover:text-white">
              Read the recipe <ArrowRight size={15} />
            </div>
          </div>
        </Link>
      </motion.article>

      <div className="grid gap-7 sm:grid-cols-2 lg:col-span-7">
        {supporting.map((meal, index) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            index={index}
            sizes="(max-width: 640px) 100vw, 30vw"
          />
        ))}
      </div>
    </div>
  );
}

export function RegionStrip({ meals = [] }) {
  const regions = meals
    .map((meal) => meal.strArea || meal.strCountry)
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index)
    .slice(0, 6);

  if (!regions.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-rule py-5">
      <p className="eyebrow text-[0.625rem]">Cuisines in this week&apos;s selection</p>
      {regions.map((region) => (
        <Link
          key={region}
          href={`/recipes?area=${encodeURIComponent(region)}`}
          className="link-underline inline-flex items-center gap-1.5 text-[0.9375rem] text-ink-soft hover:text-coral-dark"
        >
          <MapPin size={14} className="text-coral" />
          {region}
        </Link>
      ))}
    </div>
  );
}
