import { useState, useEffect, useMemo } from 'react';
import { Loader2, Zap } from 'lucide-react';
import { api } from '@/services/api';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { SearchBar } from '@/components/search/SearchBar';
import { CategoryFilter } from '@/components/search/CategoryFilter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Recipe, Category, CategoryInfo } from '@/types';

function RecipeCardSkeleton() {
  return (
    <Card className="overflow-hidden bg-cyber-dark/50 border-cyber-grid">
      <Skeleton className="aspect-[4/3] sm:aspect-video bg-cyber-grid" />
      <CardContent className="p-3 sm:p-4 space-y-2">
        <Skeleton className="h-5 w-3/4 bg-cyber-grid" />
        <Skeleton className="h-4 w-full bg-cyber-grid" />
        <Skeleton className="h-4 w-2/3 bg-cyber-grid" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-5 w-16 rounded-full bg-cyber-grid" />
          <Skeleton className="h-5 w-16 rounded-full bg-cyber-grid" />
        </div>
      </CardContent>
    </Card>
  );
}

export function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);

  // Fetch initial data
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [recipesData, categoriesData] = await Promise.all([
          api.getAllRecipes(),
          api.getAllCategories(),
        ]);
        setRecipes(recipesData);
        setCategories(categoriesData);
      } catch (err) {
        setError('Failed to load recipes. Make sure the backend is running.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Filter recipes based on search and categories
  const filteredRecipes = useMemo(() => {
    let result = recipes;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (recipe) =>
          recipe.name.toLowerCase().includes(query) ||
          recipe.description.toLowerCase().includes(query) ||
          recipe.ingredients.some((ing) => ing.toLowerCase().includes(query))
      );
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      result = result.filter((recipe) =>
        selectedCategories.some((cat) => recipe.categories.includes(cat))
      );
    }

    return result;
  }, [recipes, searchQuery, selectedCategories]);

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="p-6 sm:p-8 max-w-md text-center bg-cyber-dark border-neon-magenta/50">
          <CardContent className="p-0">
            <div className="text-neon-magenta font-orbitron text-lg sm:text-xl mb-4">SYSTEM ERROR</div>
            <p className="text-cyber-light mb-4 text-sm sm:text-base">{error}</p>
            <Button
              onClick={() => window.location.reload()}
              className="cyber-btn"
            >
              RETRY CONNECTION
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Section */}
      <div className="relative py-8 sm:py-12 px-4 text-center overflow-hidden">
        {/* Background grid effect */}
        <div className="absolute inset-0 cyber-grid-bg opacity-50" />

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
            <Zap className="w-4 h-4 sm:w-6 sm:h-6 text-neon-yellow" />
            <span className="font-orbitron text-[10px] sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-neon-cyan uppercase">
              System Online
            </span>
            <Zap className="w-4 h-4 sm:w-6 sm:h-6 text-neon-yellow" />
          </div>

          <h1 className="font-orbitron text-2xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            <span className="text-white">HEALTHY</span>{' '}
            <span className="neon-text-cyan">RECIPES</span>
          </h1>

          <p className="text-cyber-light max-w-2xl mx-auto font-share-tech text-sm sm:text-base px-4">
            Fuel your body with optimized nutrition. Browse our collection of
            health-focused recipes designed for peak performance.
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 sm:space-y-6 px-4">
        <div className="max-w-2xl mx-auto">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name, ingredient..."
          />
        </div>

        {!loading && (
          <CategoryFilter
            categories={categories}
            selected={selectedCategories}
            onChange={setSelectedCategories}
          />
        )}
      </div>

      {/* Results Count */}
      {!loading && (
        <div className="px-4 flex flex-wrap items-center justify-between gap-2">
          <div className="font-share-tech text-xs sm:text-sm text-cyber-light">
            <span className="text-neon-cyan font-orbitron">{filteredRecipes.length}</span>
            {' '}recipes found
          </div>

          {(searchQuery || selectedCategories.length > 0) && (
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategories([]);
              }}
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-neon-magenta hover:text-neon-magenta/70 hover:bg-neon-magenta/10"
            >
              Reset filters
            </Button>
          )}
        </div>
      )}

      {/* Recipe Grid */}
      {loading ? (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-4">
          {[...Array(8)].map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-4">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 sm:py-16 px-4">
          <Card className="inline-block p-6 sm:p-8 bg-cyber-dark border-cyber-grid">
            <CardContent className="p-0">
              <div className="font-orbitron text-lg sm:text-xl text-cyber-light mb-2">NO MATCHES FOUND</div>
              <p className="text-cyber-light/60 font-share-tech text-sm">
                Try adjusting your search or filter criteria
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
