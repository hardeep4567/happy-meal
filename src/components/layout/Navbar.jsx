"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, Heart, Shuffle, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Logo from "@/components/common/Logo";
import { fetchRandomRecipe } from "@/redux/slices/recipeSlice";
import { selectFavorites } from "@/redux/slices/favoriteSlice";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Explore" },
  { href: "/favorites", label: "Favourites" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  const handleSurprise = async () => {
    setOpen(false);
    const result = await dispatch(fetchRandomRecipe());
    const meal = result?.payload;
    if (meal?.idMeal) router.push(`/recipe/${meal.idMeal}`);
    else router.push("/recipes");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] w-full max-w-[1320px] items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="focus-ring group flex items-center gap-3 rounded-md">
          <Logo size={38} />
          <span className="leading-none">
            <span className="font-display block text-[1.35rem] font-black tracking-[-0.02em] text-ink">
              Happy Meal
            </span>
            <span className="eyebrow block text-[0.5625rem] tracking-[0.28em] text-taupe">
              Recipe finder
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline focus-ring rounded-sm text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-ink-soft hover:text-coral-dark"
            >
              {link.label}
              {link.href === "/favorites" && favorites.length > 0 && (
                <span className="tabular ml-1.5 rounded-full bg-coral-tint px-1.5 py-0.5 text-[0.625rem] font-semibold tracking-normal text-coral-dark">
                  {favorites.length}
                </span>
              )}
            </Link>
          ))}

          <button
            type="button"
            onClick={handleSurprise}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 bg-ink px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-coral hover:border-coral"
          >
            <Shuffle size={14} strokeWidth={2.4} />
            Surprise me
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <Link
            href="/recipes"
            aria-label="Search recipes"
            className="focus-ring rounded-full border border-rule p-2.5 text-ink"
          >
            <Search size={18} />
          </Link>
          <Link
            href="/favorites"
            aria-label="Favourites"
            className="focus-ring relative rounded-full border border-rule p-2.5 text-ink"
          >
            <Heart size={18} />
            {favorites.length > 0 && (
              <span className="tabular absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-coral px-1 text-[0.625rem] font-semibold text-white">
                {favorites.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="focus-ring rounded-full border border-rule p-2.5 text-ink"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-rule bg-paper px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-rule/70 py-3.5 font-display text-2xl font-semibold text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleSurprise}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-paper"
          >
            <Shuffle size={14} /> Surprise me
          </button>
        </div>
      )}
    </header>
  );
}


