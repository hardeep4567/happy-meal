/** Pure helpers for turning raw TheMealDB records into presentation-ready data. */

export function getIngredients(meal) {
  if (!meal) return [];
  const items = [];
  for (let index = 1; index <= 20; index += 1) {
    const name = (meal[`strIngredient${index}`] || "").trim();
    const measure = (meal[`strMeasure${index}`] || "").trim();
    if (!name) continue;
    items.push({ index, name, measure: measure || "—" });
  }
  return items;
}

export function splitInstructions(text = "") {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
  if (!normalized) return [];

  let steps = normalized
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (steps.length < 3 && normalized.length > 160) {
    steps = normalized
      .split(/(?<=\.)\s+(?=[A-Z0-9])/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  return steps;
}

export function extractTags(meal) {
  if (!meal?.strTags) return [];
  return String(meal.strTags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 4);
}

/** Thumbs are full-size remote images; this swaps in the recipe photo we want. */
export function mealImage(meal) {
  return meal?.strMealThumb || "";
}

export function toFavoriteRecord(meal) {
  return {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    strCategory: meal.strCategory || "",
    strArea: meal.strArea || "",
    strCountry: meal.strCountry || "",
  };
}

export function excerpt(text = "", length = 150) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= length) return clean;
  return `${clean.slice(0, length).replace(/[,;.\s]+$/, "")}…`;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}
