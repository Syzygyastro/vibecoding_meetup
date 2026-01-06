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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Recipe } from '@/types';

const categoryColors: Record<string, string> = {
  keto: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan',
  vegan: 'bg-neon-green/20 text-neon-green border-neon-green',
  vegetarian: 'bg-neon-green/20 text-neon-green border-neon-green',
  'low-carb': 'bg-neon-purple/20 text-neon-purple border-neon-purple',
  'high-protein': 'bg-neon-magenta/20 text-neon-magenta border-neon-magenta',
  paleo: 'bg-neon-yellow/20 text-neon-yellow border-neon-yellow',
  mediterranean: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan',
  'gluten-free': 'bg-neon-purple/20 text-neon-purple border-neon-purple',
  'dairy-free': 'bg-neon-magenta/20 text-neon-magenta border-neon-magenta',
};

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { toggleFavorite, isFavorite, addToMealPlan, getMealPlanForDay } = useApp();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 text-neon-cyan animate-spin" />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="p-6 sm:p-8 max-w-md text-center bg-cyber-dark border-neon-magenta/50">
          <CardContent className="p-0">
            <div className="text-neon-magenta font-orbitron text-lg sm:text-xl mb-4">RECIPE NOT FOUND</div>
            <Link to="/">
              <Button className="cyber-btn">RETURN TO BASE</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const favorite = isFavorite(recipe.id);

  const handleAddToMealPlan = (day: string) => {
    addToMealPlan(day, recipe.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 sm:py-8">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-cyber-light hover:text-neon-cyan transition-colors mb-4 sm:mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-share-tech">Back to recipes</span>
      </Link>

      <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* Hero Image */}
          <div className="relative rounded-lg overflow-hidden">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-48 sm:h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />

            {/* Categories on image */}
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2">
              {recipe.categories.slice(0, 4).map((cat) => (
                <Badge
                  key={cat}
                  variant="outline"
                  className={cn(
                    "text-[10px] sm:text-xs font-orbitron uppercase tracking-wider backdrop-blur-sm",
                    categoryColors[cat] || 'text-cyber-light border-cyber-grid'
                  )}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          </div>

          {/* Title and Actions */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="font-orbitron text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1.5 sm:mb-2">
                {recipe.name}
              </h1>
              <p className="text-cyber-light font-share-tech text-sm sm:text-base">{recipe.description}</p>
            </div>

            <div className="flex gap-2 shrink-0">
              {/* Favorite Button */}
              <Button
                onClick={() => toggleFavorite(recipe.id)}
                variant="outline"
                size="icon"
                className={cn(
                  "h-10 w-10 sm:h-11 sm:w-11 rounded-lg transition-all duration-300",
                  favorite
                    ? "border-neon-magenta bg-neon-magenta/20 text-neon-magenta shadow-[0_0_15px_rgba(255,0,170,0.3)]"
                    : "border-cyber-grid text-cyber-light hover:border-neon-magenta hover:text-neon-magenta"
                )}
              >
                <Heart className={cn("w-5 h-5", favorite && "fill-current")} />
              </Button>

              {/* Add to Meal Plan */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg border-cyber-grid text-cyber-light hover:border-neon-cyan hover:text-neon-cyan"
                  >
                    <Calendar className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 bg-cyber-darker border-cyber-grid"
                >
                  <div className="px-2 py-1.5 font-orbitron text-xs text-cyber-light">
                    ADD TO DAY:
                  </div>
                  {DAYS_OF_WEEK.map((day) => {
                    const isAdded = getMealPlanForDay(day).includes(recipe.id);
                    return (
                      <DropdownMenuItem
                        key={day}
                        onClick={() => handleAddToMealPlan(day)}
                        className={cn(
                          "font-share-tech cursor-pointer",
                          isAdded
                            ? "text-neon-green"
                            : "text-cyber-light hover:text-neon-cyan"
                        )}
                      >
                        {day}
                        {isAdded && <Check className="w-4 h-4 ml-auto" />}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 sm:gap-6 py-3 sm:py-4 border-y border-cyber-grid">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-neon-cyan" />
              <div>
                <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">Prep Time</div>
                <div className="font-orbitron text-sm sm:text-base text-white">{recipe.prep_time} min</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ChefHat className="w-4 h-4 sm:w-5 sm:h-5 text-neon-magenta" />
              <div>
                <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">Cook Time</div>
                <div className="font-orbitron text-sm sm:text-base text-white">{recipe.cook_time} min</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-neon-purple" />
              <div>
                <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">Servings</div>
                <div className="font-orbitron text-sm sm:text-base text-white">{recipe.servings}</div>
              </div>
            </div>
          </div>

          {/* Nutrition Panel - Mobile */}
          <div className="lg:hidden">
            <NutritionPanel nutrition={recipe.nutrition} />
          </div>

          {/* Ingredients */}
          <Card className="bg-cyber-dark/50 border-cyber-grid">
            <CardHeader className="pb-2 sm:pb-4">
              <CardTitle className="font-orbitron text-base sm:text-lg text-white flex items-center gap-2">
                <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-neon-cyan" />
                INGREDIENTS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1.5 sm:space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 sm:gap-3 text-cyber-light font-share-tech text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 mt-1.5 sm:mt-2 bg-neon-cyan rounded-full shrink-0" />
                    {ingredient}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card className="bg-cyber-dark/50 border-cyber-grid">
            <CardHeader className="pb-2 sm:pb-4">
              <CardTitle className="font-orbitron text-base sm:text-lg text-white flex items-center gap-2">
                <ChefHat className="w-4 h-4 sm:w-5 sm:h-5 text-neon-magenta" />
                INSTRUCTIONS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 sm:space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex gap-3 sm:gap-4">
                    <span className="font-orbitron text-neon-cyan shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded border border-neon-cyan/50 flex items-center justify-center text-xs sm:text-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-cyber-light font-share-tech pt-0.5 sm:pt-1 text-sm sm:text-base">{instruction}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Nutrition (Desktop) */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-20">
            <NutritionPanel nutrition={recipe.nutrition} />
          </div>
        </div>
      </div>
    </div>
  );
}
