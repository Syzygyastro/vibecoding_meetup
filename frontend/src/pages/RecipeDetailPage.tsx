import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Heart, Clock, Users, ChefHat, 
  Plus, Check, Calendar, Loader2 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { api } from '@/services/api';
import { useApp, DAYS_OF_WEEK } from '@/context/AppContext';
import { NutritionPanel } from '@/components/recipes/NutritionPanel';
import type { Recipe } from '@/types';

const categoryColors: Record<string, string> = {
  keto: 'text-neon-cyan border-neon-cyan',
  vegan: 'text-neon-green border-neon-green',
  vegetarian: 'text-neon-green border-neon-green',
  'low-carb': 'text-neon-purple border-neon-purple',
  'high-protein': 'text-neon-magenta border-neon-magenta',
  paleo: 'text-neon-yellow border-neon-yellow',
  mediterranean: 'text-neon-cyan border-neon-cyan',
  'gluten-free': 'text-neon-purple border-neon-purple',
  'dairy-free': 'text-neon-magenta border-neon-magenta',
};

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { toggleFavorite, isFavorite, addToMealPlan, getMealPlanForDay } = useApp();
  
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showMealPlanDropdown, setShowMealPlanDropdown] = useState(false);

  useEffect(() => {
    async function fetchRecipe() {
      if (!id) return;
      try {
        setLoading(true);
        const data = await api.getRecipeById(id);
        setRecipe(data);
      } catch (err) {
        setError('Recipe not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="cyber-card p-8 max-w-md text-center">
          <div className="text-neon-magenta font-orbitron text-xl mb-4">RECIPE NOT FOUND</div>
          <Link to="/" className="cyber-btn inline-block">
            RETURN TO BASE
          </Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(recipe.id);

  const handleAddToMealPlan = (day: string) => {
    addToMealPlan(day, recipe.id);
    setShowMealPlanDropdown(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-cyber-light hover:text-neon-cyan transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-share-tech">Back to recipes</span>
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Image */}
          <div className="relative rounded-lg overflow-hidden">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />
            
            {/* Categories on image */}
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              {recipe.categories.map((cat) => (
                <span
                  key={cat}
                  className={cn(
                    "px-3 py-1 text-xs font-orbitron uppercase tracking-wider border rounded-full backdrop-blur-sm bg-cyber-black/50",
                    categoryColors[cat] || 'text-cyber-light border-cyber-grid'
                  )}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Title and Actions */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-2">
                {recipe.name}
              </h1>
              <p className="text-cyber-light font-share-tech">{recipe.description}</p>
            </div>

            <div className="flex gap-2 shrink-0">
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(recipe.id)}
                className={cn(
                  "p-3 rounded-lg border transition-all duration-300",
                  favorite
                    ? "border-neon-magenta bg-neon-magenta/20 text-neon-magenta shadow-[0_0_15px_rgba(255,0,170,0.3)]"
                    : "border-cyber-grid text-cyber-light hover:border-neon-magenta hover:text-neon-magenta"
                )}
              >
                <Heart className={cn("w-5 h-5", favorite && "fill-current")} />
              </button>

              {/* Add to Meal Plan */}
              <div className="relative">
                <button
                  onClick={() => setShowMealPlanDropdown(!showMealPlanDropdown)}
                  className="p-3 rounded-lg border border-cyber-grid text-cyber-light hover:border-neon-cyan hover:text-neon-cyan transition-all duration-300"
                >
                  <Calendar className="w-5 h-5" />
                </button>

                {showMealPlanDropdown && (
                  <div className="absolute right-0 top-full mt-2 w-48 cyber-card rounded-lg p-2 z-50">
                    <div className="font-orbitron text-xs text-cyber-light mb-2 px-2">
                      ADD TO DAY:
                    </div>
                    {DAYS_OF_WEEK.map((day) => {
                      const isAdded = getMealPlanForDay(day).includes(recipe.id);
                      return (
                        <button
                          key={day}
                          onClick={() => handleAddToMealPlan(day)}
                          className={cn(
                            "w-full px-3 py-2 text-left text-sm font-share-tech rounded transition-colors flex items-center justify-between",
                            isAdded
                              ? "text-neon-green bg-neon-green/10"
                              : "text-cyber-light hover:bg-cyber-grid hover:text-neon-cyan"
                          )}
                        >
                          {day}
                          {isAdded && <Check className="w-4 h-4" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 py-4 border-y border-cyber-grid">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-neon-cyan" />
              <div>
                <div className="text-xs text-cyber-light font-share-tech">Prep Time</div>
                <div className="font-orbitron text-white">{recipe.prep_time} min</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-neon-magenta" />
              <div>
                <div className="text-xs text-cyber-light font-share-tech">Cook Time</div>
                <div className="font-orbitron text-white">{recipe.cook_time} min</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-neon-purple" />
              <div>
                <div className="text-xs text-cyber-light font-share-tech">Servings</div>
                <div className="font-orbitron text-white">{recipe.servings}</div>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="cyber-card p-6 rounded-lg">
            <h2 className="font-orbitron text-lg text-white mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-neon-cyan" />
              INGREDIENTS
            </h2>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-cyber-light font-share-tech"
                >
                  <span className="w-2 h-2 mt-2 bg-neon-cyan rounded-full shrink-0" />
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="cyber-card p-6 rounded-lg">
            <h2 className="font-orbitron text-lg text-white mb-4 flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-neon-magenta" />
              INSTRUCTIONS
            </h2>
            <ol className="space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-4">
                  <span className="font-orbitron text-neon-cyan shrink-0 w-8 h-8 rounded border border-neon-cyan/50 flex items-center justify-center text-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-cyber-light font-share-tech pt-1">{instruction}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Sidebar - Nutrition */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <NutritionPanel nutrition={recipe.nutrition} />
          </div>
        </div>
      </div>
    </div>
  );
}

