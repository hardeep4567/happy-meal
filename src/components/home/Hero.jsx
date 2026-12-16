"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SearchBar from "@/components/common/SearchBar";
import { fetchHomeFeed, selectHome } from "@/redux/slices/recipeSlice";

const stats = [
  { value: "1,000+", label: "Recipes indexed" },
  { value: "195", label: "Cuisines & regions" },
  { value: "14", label: "Cooking categories" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const router = useRouter();
  const dispatch = useDispatch();
  const home = useSelector(selectHome);
  const meals = home.featured.filter((meal) => meal.strMealThumb);
  const [slide, setSlide] = useState(0);
  const imageRef = useRef(null);
  const heroMeal = meals[slide];

  useEffect(() => {
    if (home.status === "idle") dispatch(fetchHomeFeed());
  }, [dispatch, home.status]);

  useEffect(() => {
    if (!meals.length) return undefined;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % meals.length), 5000);
    return () => window.clearInterval(timer);
  }, [meals.length]);

  useEffect(() => {
    if (!imageRef.current || !heroMeal) return;
    gsap.fromTo(imageRef.current, { opacity: 0.35, scale: 1.045 }, {
      opacity: 1, scale: 1, duration: 0.8, ease: "power2.out",
    });
  }, [heroMeal]);

  const changeSlide = (direction) => {
    setSlide((current) => (current + direction + meals.length) % meals.length);
  };

  const handleSearch = (query) => {
    router.push(query ? `/recipes?q=${encodeURIComponent(query)}` : "/recipes");
  };

  return (
    <section className="relative overflow-hidden border-b border-rule">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-0 lg:pb-24 lg:pt-20">
        <div className="relative z-10 lg:pr-12">
          <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-coral" />
              <p className="eyebrow">The everyday cookbook index</p>
            </div>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="display-title mt-6 text-[clamp(3.15rem,8.2vw,6.5rem)] text-ink"
          >
            Cook what
            <br />
            you&apos;re{" "}
            <span className="italic text-coral" style={{ fontVariationSettings: '"SOFT" 40, "WONK" 1' }}>
              craving.
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="mt-7 max-w-[46ch] text-[1.125rem] leading-[1.65] text-taupe"
          >
            Happy Meal is a searchable recipe library built on TheMealDB — thousands of dishes,
            sorted by name, category and cuisine, with the ingredients and method laid out
            the way a good cookbook lays them out.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeUp}
            className="mt-9 lg:w-[calc(100%+5.5rem)]"
          >
            <SearchBar onSubmit={handleSearch} />
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.8125rem] text-taupe">
              <span className="eyebrow text-[0.625rem]">Popular right now</span>
              {["chicken", "seafood", "pasta", "vegan", "dessert"].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleSearch(term)}
                  className="focus-ring rounded-full border border-rule bg-white/70 px-3 py-1.5 text-[0.75rem] font-medium text-ink-soft transition-colors duration-300 hover:border-coral hover:text-coral-dark"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="visible"
            custom={4}
            variants={fadeUp}
            className="mt-11 grid max-w-lg grid-cols-3 border-t border-rule pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="pr-4">
                <dt className="font-display tabular text-[1.9rem] font-bold leading-none text-ink">
                  {stat.value}
                </dt>
                <dd className="eyebrow mt-2 text-[0.625rem] leading-tight">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, clipPath: "inset(0 0 12% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:-mr-[6vw]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-rule bg-paper-2 sm:aspect-[16/11] lg:aspect-[4/4.4]">
            {heroMeal ? (
              <Image
                key={heroMeal.idMeal}
                ref={imageRef}
                src={heroMeal.strMealThumb}
                alt={heroMeal.strieal}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div
                aria-label="Recipe photo loading"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(232,91,50,0.42),transparent_38%),radial-gradient(ellipse_at_35%_75%,rgba(104,75,49,0.38),transparent_44%),linear-gradient(135deg,#e9d9c3,#b8a184)]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/25 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-4 left-4 z-10 w-[min(310px,calc(100%-2rem))] rounded-2xl border border-white/60 bg-paper/95 p-4 shadow-[0_24px_56px_-26px_rgba(34,26,20,0.8)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:p-5 lg:bottom-8 lg:left-8">
            <p className="eyebrow eyebrow-serif text-[0.875rem] italic text-coral-dark">Tonight&apos;s pick</p>
            <p className="font-display mt-2 line-clamp-2 break-words text-[1.05rem] font-semibold leading-snug text-ink sm:text-[1.125rem]">
              {heroMeal?.strieal || "A good recipe is on its way."}
            </p>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-rule pt-3">
              <span className="min-w-0 truncate text-[0.625rem] uppercase tracking-[0.1em] text-taupe sm:text-[0.6875rem] sm:tracking-[0.12em]">
                {heroMeal ? [heroMeal.strCategory, heroMeal.strArea].filter(Boolean).join(" · ") : "From TheMealDB"}
              </span>
              <div className="flex shrink-0 gap-1">
                <button type="button" onClick={() => changeSlide(-1)} disabled={meals.length < 2} aria-label="Previous recipe" className="focus-ring rounded-full border border-rule bg-white p-2 text-ink transition-colors hover:border-coral hover:text-coral-dark disabled:opacity-40"><ChevronLeft size={15} /></button>
                <button type="button" onClick={() => changeSlide(1)} disabled={meals.length < 2} aria-label="Next recipe" className="focus-ring rounded-full border border-rule bg-white p-2 text-ink transition-colors hover:border-coral hover:text-coral-dark disabled:opacity-40"><ChevronRight size={15} /></button>
              </div>
            </div>
            {heroMeal && (
              <Link href={`/recipe/${heroMeal.idMeal}`} className="mt-3 inline-flex min-h-10 items-center text-[0.6875rem] font-semibold uppercase tracking-[0.13em] text-coral-dark underline underline-offset-4 hover:text-ink">
                View recipe
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}





