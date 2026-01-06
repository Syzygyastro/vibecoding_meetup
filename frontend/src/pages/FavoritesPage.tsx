import { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '@/services/api';
import { useApp } from '@/context/AppContext';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Recipe } from '@/types';

export function FavoritesPage() {
  const { favorites } = useApp();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFavoriteRecipes() {
      if (favorites.length === 0) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const allRecipes = await api.getAllRecipes();
        const favoriteRecipes = allRecipes.filter((r) => favorites.includes(r.id));
        setRecipes(favoriteRecipes);
      } catch (err) {
        console.error('Failed to fetch recipes:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFavoriteRecipes();
  }, [favorites]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 text-neon-cyan animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center py-6 sm:py-8 px-4">
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-neon-magenta" />
          <h1 className="font-orbitron text-2xl sm:text-3xl font-bold text-white">
            YOUR <span className="text-neon-magenta">FAVORITES</span>
          </h1>
        </div>
        <p className="text-cyber-light font-share-tech text-sm sm:text-base">
          {favorites.length > 0
            ? `${favorites.length} recipe${favorites.length === 1 ? '' : 's'} saved`
            : 'No favorites yet'}
        </p>
      </div>

      {/* Content */}
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 sm:py-16 px-4">
          <Card className="inline-block p-6 sm:p-8 bg-cyber-dark border-cyber-grid max-w-sm">
            <CardContent className="p-0">
              <Heart className="w-12 h-12 sm:w-16 sm:h-16 text-cyber-grid mx-auto mb-3 sm:mb-4" />
              <h2 className="font-orbitron text-lg sm:text-xl text-white mb-2">NO FAVORITES YET</h2>
              <p className="text-cyber-light font-share-tech mb-4 sm:mb-6 text-sm sm:text-base">
                Start exploring recipes and click the heart icon to save your favorites
              </p>
              <Link to="/">
                <Button className="cyber-btn text-sm">BROWSE RECIPES</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
