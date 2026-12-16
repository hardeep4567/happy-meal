import RecipesExplorer from "@/components/recipes/RecipesExplorer";

export const metadata = {
  title: "Explore recipes",
  description:
    "Search thousands of recipes by name, filter by category and cuisine, and save the ones you love.",
};

export default async function RecipesPage({ searchParams }) {
  const params = await searchParams;
  return <RecipesExplorer initialFilters={params || {}} />;
}
