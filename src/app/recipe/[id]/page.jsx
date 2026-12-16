import RecipeDetail from "@/components/recipes/RecipeDetail";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: "Recipe",
    description: `Full ingredients, method and video tutorial for recipe ${id} on Happy Meal.`,
  };
}

export default async function RecipePage({ params }) {
  const { id } = await params;
  return <RecipeDetail id={id} />;
}
