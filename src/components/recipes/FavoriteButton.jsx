import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleFavorite,
  selectFavoriteIds,
} from "@/redux/slices/favoriteSlice";

export default function FavoriteButton({ meal, variant = "floating", label }) {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);
  const isFavorite = favoriteIds.includes(String(meal?.idMeal));

  const handleToggle = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dispatch(toggleFavorite(meal));
  };

  if (variant === "wide") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isFavorite}
        className={`focus-ring inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
          isFavorite
            ? "bg-coral text-white hover:bg-coral-dark"
            : "border border-ink/15 bg-white text-ink hover:border-coral hover:text-coral-dark"
        }`}
      >
        <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
        {isFavorite ? "Saved to favourites" : label || "Save this recipe"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "Remove from favourites" : "Add to favourites"}
      className={`focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-all duration-300 ${
        isFavorite
          ? "border-coral bg-coral text-white"
          : "border-white/60 bg-white/85 text-ink hover:border-coral hover:text-coral-dark"
      }`}
    >
      <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
    </button>
  );
}
