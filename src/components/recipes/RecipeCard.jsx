"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import FavoriteButton from "./FavoriteButton";

export default function RecipeCard({ meal, index = 0, sizes = "(max-width: 768px) 100vw, 33vw" }) {
  if (!meal) return null;

  const title = meal.strMeal || "Untitled recipe";
  const meta = [meal.strCategory, meal.strArea || meal.strCountry].filter(Boolean);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.35), ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="absolute right-4 top-4 z-20">
        <FavoriteButton meal={meal} />
      </div>

      <Link
        href={`/recipe/${meal.idMeal}`}
        className="card-frame focus-ring block overflow-hidden rounded-[1.45rem]"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
          {meal.strMealThumb ? (
            <Image
              src={meal.strMealThumb}
              alt={title}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <div className="shimmer h-full w-full" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="px-5 pb-5 pt-4">
          {meta.length > 0 && (
            <p className="eyebrow flex items-center gap-1.5 text-[0.625rem]">
              {meta.map((item, metaIndex) => (
                <span key={item} className="flex items-center gap-1.5">
                  {metaIndex > 0 && <span className="text-rule">/</span>}
                  {metaIndex === 1 ? <MapPin size={11} strokeWidth={2.2} /> : null}
                  <span className={metaIndex === 1 ? "text-taupe" : "text-coral-dark"}>{item}</span>
                </span>
              ))}
            </p>
          )}
          <h3 className="font-display mt-2.5 text-[1.25rem] font-semibold leading-[1.2] text-ink">
            {title}
          </h3>
          <div className="wipe-rule mt-3.5" />
        </div>
      </Link>
    </motion.article>
  );
}
