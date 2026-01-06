import { X, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useApp, DAYS_OF_WEEK } from '@/context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Recipe } from '@/types';

interface MealCalendarProps {
  recipes: Recipe[];
}

export function MealCalendar({ recipes }: MealCalendarProps) {
  const { getMealPlanForDay, removeFromMealPlan } = useApp();

  const getRecipeById = (id: string) => recipes.find((r) => r.id === id);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
      {DAYS_OF_WEEK.map((day) => {
        const dayRecipeIds = getMealPlanForDay(day);
        const dayRecipes = dayRecipeIds
          .map(getRecipeById)
          .filter((r): r is Recipe => r !== undefined);

        return (
          <Card
            key={day}
            className={cn(
              "min-h-[160px] sm:min-h-[200px] flex flex-col bg-cyber-dark/50 border-cyber-grid",
              dayRecipes.length > 0 && "border-neon-cyan/30"
            )}
          >
            {/* Day Header */}
            <CardHeader className="py-2 px-3 sm:py-3 sm:px-4 border-b border-cyber-grid">
              <CardTitle className="flex items-center justify-between">
                <span className="font-orbitron text-xs sm:text-sm text-neon-cyan tracking-wider">
                  {day.slice(0, 3).toUpperCase()}
                </span>
                {dayRecipes.length > 0 && (
                  <span className="text-[10px] sm:text-xs text-cyber-light font-share-tech">
                    {dayRecipes.reduce((sum, r) => sum + r.nutrition.calories, 0)} cal
                  </span>
                )}
              </CardTitle>
            </CardHeader>

            {/* Meals */}
            <CardContent className="flex-1 p-2 sm:p-3 space-y-1.5 sm:space-y-2">
              {dayRecipes.length > 0 ? (
                dayRecipes.map((recipe, index) => (
                  <div
                    key={`${recipe.id}-${index}`}
                    className="group relative bg-cyber-darker rounded p-1.5 sm:p-2 border border-cyber-grid hover:border-neon-cyan/50 transition-colors"
                  >
                    <Link
                      to={`/recipe/${recipe.id}`}
                      className="block text-xs sm:text-sm text-cyber-light hover:text-neon-cyan font-share-tech line-clamp-2"
                    >
                      {recipe.name}
                    </Link>
                    <Button
                      onClick={() => removeFromMealPlan(day, recipe.id)}
                      variant="ghost"
                      size="icon"
                      className="absolute -top-1 -right-1 h-5 w-5 sm:h-6 sm:w-6 bg-cyber-black rounded-full border border-cyber-grid opacity-0 group-hover:opacity-100 transition-opacity hover:border-neon-magenta hover:text-neon-magenta p-0"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                    <div className="text-[9px] sm:text-[10px] text-cyber-light/60 mt-0.5 sm:mt-1">
                      {recipe.nutrition.calories} cal
                    </div>
                  </div>
                ))
              ) : (
                <Link
                  to="/"
                  className="flex-1 flex flex-col items-center justify-center text-cyber-grid hover:text-neon-cyan/50 transition-colors group h-full min-h-[80px]"
                >
                  <Plus className="w-6 h-6 sm:w-8 sm:h-8 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-xs font-share-tech">Add meal</span>
                </Link>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
