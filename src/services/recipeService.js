import api from "./api";

/**
 * Recipe data service — pure API access, no UI knowledge.
 * TheMealDB free test key is `1`, which is baked into the base URL above.
 */

const meals = (payload) => (Array.isArray(payload?.meals) ? payload.meals : []);
const firstMeal = (payload) => meals(payload)[0] || null;

/** search.php?s= — search recipes by name. Empty string returns the general index. */
export async function searchRecipes(query = "") {
  const { data } = await api.get("/search.php", { params: { s: query } });
  return meals(data);
}

/** search.php?f=a — search recipes by first letter. */
export async function searchByLetter(letter = "a") {
  const { data } = await api.get("/search.php", { params: { f: letter } });
  return meals(data);
}

/** categories.php — every recipe category with thumbnail + description. */
export async function getCategories() {
  const { data } = await api.get("/categories.php");
  return Array.isArray(data?.categories) ? data.categories : [];
}

/** filter.php?c=Seafood — lightweight list filtered by category. */
export async function filterByCategory(category) {
  const { data } = await api.get("/filter.php", { params: { c: category } });
  return meals(data);
}

/** filter.php?a=Italian — lightweight list filtered by cuisine / area. */
export async function filterByArea(area) {
  const { data } = await api.get("/filter.php", { params: { a: area } });
  return meals(data);
}

/** lookup.php?i=52772 — full recipe record. */
export async function getRecipeById(id) {
  const { data } = await api.get("/lookup.php", { params: { i: id } });
  return firstMeal(data);
}

/** random.php — one random recipe. */
export async function getRandomRecipe() {
  const { data } = await api.get("/random.php");
  return firstMeal(data);
}

/**
 * Unified explorer used by the /recipes page.
 * Combines free-text search with category + cuisine filters.
 */
export async function exploreRecipes({ query = "", category = "", area = "" } = {}) {
  const trimmed = query.trim();
  const wantsCategory = Boolean(category);
  const wantsArea = Boolean(area);

  if (!wantsCategory && !wantsArea) {
    return trimmed ? searchRecipes(trimmed) : searchRecipes("");
  }

  const requests = [];
  if (wantsCategory) requests.push(filterByCategory(category));
  if (wantsArea) requests.push(filterByArea(area));

  const [first, second] = await Promise.all(requests);
  let results = wantsCategory && wantsArea ? intersect(first, second) : first || second || [];

  if (trimmed) {
    const needle = trimmed.toLowerCase();
    results = results.filter((meal) => (meal.strMeal || "").toLowerCase().includes(needle));
  }
  return results;
}

function intersect(a = [], b = []) {
  const ids = new Set(b.map((meal) => meal.idMeal));
  return a.filter((meal) => ids.has(meal.idMeal));
}
