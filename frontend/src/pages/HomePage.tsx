import { useState, useEffect, useMemo } from 'react';
import { Loader2, Zap } from 'lucide-react';
import { api } from '@/services/api';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { SearchBar } from '@/components/search/SearchBar';
import { CategoryFilter } from '@/components/search/CategoryFilter';
import type { Recipe, Category, CategoryInfo } from '@/types';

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
          <p className="font-orbitron text-neon-cyan animate-pulse">LOADING RECIPES...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="cyber-card p-8 max-w-md text-center">
          <div className="text-neon-magenta font-orbitron text-xl mb-4">SYSTEM ERROR</div>
          <p className="text-cyber-light mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="cyber-btn"
          >
            RETRY CONNECTION
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative py-12 px-4 text-center overflow-hidden">
        {/* Background grid effect */}
        <div className="absolute inset-0 cyber-grid-bg opacity-50" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-neon-yellow" />
            <span className="font-orbitron text-sm tracking-[0.3em] text-neon-cyan uppercase">
              System Online
            </span>
            <Zap className="w-6 h-6 text-neon-yellow" />
          </div>
          
          <h1 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">HEALTHY</span>{' '}
            <span className="neon-text-cyan">RECIPES</span>
          </h1>
          
          <p className="text-cyber-light max-w-2xl mx-auto font-share-tech">
            Fuel your body with optimized nutrition. Browse our collection of 
            health-focused recipes designed for peak performance.
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-6 px-4">
        <div className="max-w-2xl mx-auto">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name, ingredient, or description..."
          />
        </div>

        <CategoryFilter
          categories={categories}
          selected={selectedCategories}
          onChange={setSelectedCategories}
        />
      </div>

      {/* Results Count */}
      <div className="px-4 flex items-center justify-between">
        <div className="font-share-tech text-sm text-cyber-light">
          <span className="text-neon-cyan font-orbitron">{filteredRecipes.length}</span>
          {' '}recipes found
        </div>
        
        {(searchQuery || selectedCategories.length > 0) && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategories([]);
            }}
            className="text-xs text-neon-magenta hover:text-neon-magenta/70 font-share-tech transition-colors"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Recipe Grid */}
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="font-orbitron text-xl text-cyber-light mb-2">NO MATCHES FOUND</div>
          <p className="text-cyber-light/60 font-share-tech">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
}

