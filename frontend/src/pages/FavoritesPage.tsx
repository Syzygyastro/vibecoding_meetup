import { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '@/services/api';
import { useApp } from '@/context/AppContext';
import { RecipeCard } from '@/components/recipes/RecipeCard';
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
        <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-8 h-8 text-neon-magenta" />
          <h1 className="font-orbitron text-3xl font-bold text-white">
            YOUR <span className="text-neon-magenta">FAVORITES</span>
          </h1>
        </div>
        <p className="text-cyber-light font-share-tech">
          {favorites.length > 0
            ? `${favorites.length} recipe${favorites.length === 1 ? '' : 's'} saved`
            : 'No favorites yet'}
        </p>
      </div>

      {/* Content */}
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="cyber-card inline-block p-8 rounded-lg">
            <Heart className="w-16 h-16 text-cyber-grid mx-auto mb-4" />
            <h2 className="font-orbitron text-xl text-white mb-2">NO FAVORITES YET</h2>
            <p className="text-cyber-light font-share-tech mb-6 max-w-sm">
              Start exploring recipes and click the heart icon to save your favorites
            </p>
            <Link to="/" className="cyber-btn inline-block">
              BROWSE RECIPES
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

