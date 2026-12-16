import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ meals = [], columns = 3, emptyState = null, sizes }) {
  if (!meals.length && emptyState) return emptyState;

  const gridClass =
    columns === 4
      ? "grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : columns === 2
        ? "grid gap-x-8 gap-y-10 sm:grid-cols-2"
        : "grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={gridClass}>
      {meals.map((meal, index) => (
        <RecipeCard
          key={meal.idMeal || `${meal.strMeal}-${index}`}
          meal={meal}
          index={index}
          sizes={sizes}
        />
      ))}
    </div>
  );
}
