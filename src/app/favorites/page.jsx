import FavoritesList from "@/components/recipes/FavoritesList";

export const metadata = {
  title: "Your favourites",
  description:
    "The recipes you've saved, stored right here in your browser so they're always within reach.",
};

export default function FavoritesPage() {
  return <FavoritesList />;
}
